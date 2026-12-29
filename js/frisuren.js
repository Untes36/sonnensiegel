// Sunseal · Frisuren: flacheres Haar für alle Leute und fünf neue Frisuren je Held (Porträt, Kampf, Karte)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach questwechsel.js, vor frisuren2.js, barbier.js und start.js: Haare und Porträts müssen schon da sein).
/* S.fri={kael:2,lyra:1}: gewählte Frisur je Held, fehlt = wie von Anfang an. Kael und Kaela haben eigene Einträge.
   LK[held].fri liest das immer frisch aus dem Spielstand; so kommt die Frisur überall an, wo eine Figur gemalt wird.
   Ein neuer Held braucht fünf Einträge in FRI_WAHL (Bauart aus FRI, Name deutsch, Name englisch) und fünf in FRI_NEU (frisuren2.js).
   In der Vampirgestalt trägt Kael das Haar der Vampire. */

/* ---------- Flacheres Haar ----------
   Alles über einer Linie rückt näher an den Kopf. Die Linie liegt über den Augen, darum bleiben Gesicht und Längen, wie sie sind. */
const FRI_FLACH={port:.8,kampf:.55,karte:.6},FRI_STARK={levin:.94,brann:.66,kael:.74,kaela:.74,tarek:.76};
// Diese Helden behalten bei der Standardfrisur ihr altes, hohes Haar (Davids Wunsch, 26.12.); nur die neuen Frisuren liegen flach
const FRI_HOCH={kaela:1};
// Pinsel, der Punkte über der Linie y0 herunterholt; roh = der Pinsel darunter (für Knoten, die abstehen sollen); bis = helle Spitzen (Kaela)
function friPinsel(M,y0,k,bis){
  const f=y=>y<y0?y0-(y0-y)*k:y,F=Object.create(M);F.roh=M.roh||M;
  F.s=(pt,ra,o={})=>M.s(pt.map(p=>[p[0],f(p[1]),p[1]<y0-2?Math.max(.5,p[2]*.92):p[2]]),ra,bis&&!o.bis&&typeof ra!=='string'?{...o,bis}:o);
  F.k=(x,y,rx,ry,ra,o)=>{const a=f(y-ry),b=f(y+ry);M.k(x,(a+b)/2,rx,(b-a)/2,ra,o)};
  F.v=(pt,ra,o)=>M.v(pt.map(p=>[p[0],f(p[1])]),ra,o);
  F.ln=(a,b,c,d,...r)=>M.ln(a,f(b),c,f(d),...r);
  F.p=(x,y,...r)=>M.p(x,f(y),...r);
  return F}
{const flach=new WeakMap(),A_=(A,x,y,w,h,c,s)=>A(x,Math.round(y<3?3-(3-y)*FRI_FLACH.kampf:y),w,h,c,s);
 const um=(HA,V)=>{const q=V||HA;return{...HA,
  hinten:(M,c)=>q.hinten(friPinsel(M,3,FRI_FLACH.kampf),c),vorn:(M,c)=>q.vorn(friPinsel(M,3,FRI_FLACH.kampf),{...c,A:(...a)=>A_(c.A,...a)})}};
 const alt=HELD.kampf;HELD.kampf=function(o,...r){
  const id=heId(o),HA=HELD.haar[id],V=friVon(o);let f=flach.get(HA);if(!f)flach.set(HA,f=um(HA));
  HELD.haar[id]=V?um(HA,friKampf(V,o)):FRI_HOCH[id]?HA:f;
  try{return alt.call(this,o,...r)}finally{HELD.haar[id]=HA}};
 for(const k in VP_HELD)if(!FRI_HOCH[k])VP_HELD[k]=um(VP_HELD[k])}
let friHoch=false;
{const alt=heKarteHaar;heKarteHaar=function(M,...r){return alt(friHoch?M:friPinsel(M,2.6,FRI_FLACH.karte),...r)}}
{const alt=heKarte;heKarte=function(o,...r){
  if(FRI_HOCH[heId(o)]&&!friVon(o)){friHoch=true;try{return alt.call(this,o,...r)}finally{friHoch=false}}
  const id=heId(o),K=HE_KARTE[id],V=friVon(o),S_=V&&FRI_SCHMUCK[id],Z=S_&&!V.ohneSchmuck&&S_;
  const m=V?(...a)=>{if(id!=='kaela'&&!S_&&K.mehr)K.mehr(...a);const h=a[1].h,frei=!h||!['helm','kapuze','mitra','hut'].includes(h.t);if(frei&&V.karteMehr)V.karteMehr(friPinsel(a[0],2.6,FRI_FLACH.karte),a[1],a[2],K.farbe?K.farbe(o.hair):heHaar(o.hair));if(frei&&Z)Z.karte(friPinsel(a[0],2.6,FRI_FLACH.karte),a[2])}
    :K.mehr&&((M,...a)=>K.mehr(friPinsel(M,2.6,FRI_FLACH.karte),...a));
  HE_KARTE[id]=V?{farbe:K.farbe,kleid:K.kleid,hut:K.hut,hutHaar:K.hutHaar,...V.karte,mehr:m}:m?{...K,mehr:m}:K;
  try{return alt.call(this,o,...r)}finally{HE_KARTE[id]=K}}}
// Porträt: derselbe Haarteil zweimal, unten wie er ist, oben gestaucht
const friStauche=(fn,k,los)=>(M,q,F)=>{const x=M.x,y0=246,teil=(a,h,oben)=>{x.save();x.beginPath();x.rect(-400,a,1500,h);x.clip();if(oben){x.translate(0,y0);x.scale(1,k);x.translate(0,-y0)}M.keim(F.keim+los*131);fn(M,q,F);x.restore()};teil(y0-.6,900,0);teil(-500,y0+500.6,1)};
{const alt=aFigur;aFigur=function(o){
  const F=alt(o);if(!F)return F;const V=friVon(o);if(!V&&FRI_HOCH[F.id])return F;const k=FRI_STARK[V?'':F.id]||FRI_FLACH.port;
  if(V){F.hinten=(M,q,f)=>V.port.h(M,q,f);F.vorn=(M,q,f)=>{V.port.v(M,q,f);if(!F.hut&&!V.ohneSchmuck&&FRI_SCHMUCK[F.id])FRI_SCHMUCK[F.id].port(M)}}
  // Unter Hut und Helm schaut nur der untere Teil heraus
  if(!F.hut){F.hinten=friStauche(F.hinten,k,2);F.vorn=friStauche(F.vorn,k,7)}
  return F}}

/* ---------- Bausteine ---------- */
const friVon=o=>{const L=o&&o.fri&&!o.vampX&&!o.child&&FRI_WAHL[o.pid];return L&&L[o.fri-1]?FRI[L[o.fri-1][0]]:null};
const friFell=o=>heRamp(gbMix(gbMix(o.hair,o.skin,.3),'#2a1420',.22),'#2a1024','#fff0d8');
// Kopfhaut mit kurzen Stoppeln an den Seiten (Porträt): Umriss P
function friRasiert(M,q,P){M.form(P,aRgb(q.dunkel,.62));M.clip(P,()=>{const x=P.map(p=>p[0]),y=P.map(p=>p[1]),a0=Math.min(...x),b0=Math.min(...y),w=Math.max(...x)-a0,h=Math.max(...y)-b0;for(let i=0;i<w*h/46;i++){const a=a0+M.rnd()*w,b=b0+M.rnd()*h;M.ink([[a,b],[a+(a-334)*.03,b+8]],2,M.rnd()>.4?q.tief:q.hell,.6,()=>1)}});M.ink(P.concat([P[0]]),2.6)}
const FRI_SEITEN=[[[218,300],[208,236],[218,168],[250,122],[272,150],[250,200],[238,262],[234,304]],[[446,300],[458,236],[450,168],[420,120],[396,148],[418,200],[430,262],[434,304]]];
// Glanz, der nur auf dem Haar liegt und nicht auf der freien Stirn
const friGlanz=(M,q,y=226,ry=80)=>{const x=M.x;x.save();x.globalCompositeOperation='source-atop';for(let i=0;i<34;i++){const a=Math.PI*(1.08+.86*i/33),b=334+Math.cos(a)*111,c=y+Math.sin(a)*ry,l=18+M.rnd()*22;M.ink([[b,c-l*.5],[b+Math.cos(a)*5,c],[b+Math.cos(a)*11,c+l*.6]],i%2?8:3.4,q.glanz,i%2?.22:.5)}x.restore()};
// ohne Glanz auf der Stirn: für Frisuren, die sie frei lassen
const friFrei=v=>(M,q,F)=>{const g=M.glanz;M.glanz=(q,o={})=>friGlanz(M,q,o.y,o.ry);try{v(M,q,F)}finally{M.glanz=g}};
// glatt aus der Stirn gekämmt, eng am Kopf
function friZurueck(M,q){
  aKappe(M,q,[[212,300],[198,226],[214,146],[258,92],[334,64],[410,92],[454,146],[466,226],[450,304],[442,250],[426,196],[384,166],[332,158],[278,168],[240,198],[222,254]]);aSeiten(M,q,330);
  const L=[];for(let i=0;i<13;i++){const t=i/12*2-1,a=334+t*104,b=172+t*t*62;L.push([[a,b+4],[334+t*122,b-34+Math.abs(t)*4],[334+t*104,112+t*t*34],[334+t*52,66+t*t*12],38])}
  L.sort((a,b)=>Math.abs(b[0][0]-334)-Math.abs(a[0][0]-334));M.locks(L,q,{n:11,iw:2,pr:t=>Math.min(1,.1+t*2.4)*Math.pow(1-t,.3)});friGlanz(M,q,204,70);
  M.ink([[200,290],[198,226],[214,146],[258,92],[334,63],[410,92],[454,146],[466,226],[458,290]],4)}
const friB=t=>Math.min(1,.5+t*1.4)*(t<.88?1:Math.max(.2,1-(t-.88)*6));
const friSpiegel=L=>[...L,...L.map(l=>l.map(p=>Array.isArray(p)?[668-p[0],p[1]]:p))];
function friSchleife(M,x,y,r,c){for(const s of[-1,1]){const P=[[x,y],[x+s*r*.7,y-r*.72],[x+s*r*1.25,y-r*.5],[x+s*r*1.2,y+r*.5],[x+s*r*.66,y+r*.6]];M.form(P,M.lin(x,y-r,x+s*r,y+r,[[0,aMix(c,'#ffffff',.4)],[.5,c],[1,aMix(c,'#200820',.4)]]));M.ink([...P,P[0]],2.8);M.ink([[x+s*4,y],[x+s*r*.8,y-r*.1]],2,M.INK,.6)}
  for(const s of[-1,1])M.lock([[x,y+4],[x+s*r*.35,y+r*.9],[x+s*r*.7,y+r*1.9]],r*.5,{v:[[0,c],[1,aMix(c,'#200820',.3)]],h:[[0,c],[1,c]],sh:aRgb('#200820',.2),lo:aRgb('#200820',.2),hi:aRgb('#ffffff',.3)},{n:2,pr:friB});aKnopf(M,x,y,r*.28)}
// Kampffigur: Zopf aus Gliedern, Schleife
const friZopf=(M,h,P,r,k=.54)=>P.forEach(([x,y],i)=>M.k(x+(i&1?.5:-.3),y,r-i*.1,r*.82,h,{rand:1,h:k+(i&1?.04:-.02)}));
const friBand=(M,x,y,c='#c8485a')=>{M.p(x-1,y,c,3,1);M.p(x-1,y+1,gbMix(c,'#1a1034',.4),3,1);M.p(x,y,gbMix(c,'#ffffff',.5))};

/* ---------- Bauarten ----------
   port: h hinter, v vor dem Gesicht (Raster wie anime.js); kampf: kh, kv wie NF_HAAR; karte: Werte wie HE_KARTE, karteMehr malt den Rest */
const friNf=(f,mehr)=>({port:A_FRISUR[f],kampf:NF_HAAR[f],karte:{...NF_HAAR[f].karte,mehr:undefined},karteMehr:mehr});
const friDutt=(M,o,art,h)=>{const x=art==='seite'?11:7.5,y=art==='rücken'?3.4:art==='seite'?.6:-.8;M.k(x,y,2.6,2.6,h,{rand:1,h:.6});M.ln(x-1.4,y+.4,x+1.4,y+.8,h[1])};
const FRI={
  soldat:friNf('kurz'),scheitel:friNf('seite'),stoppel:friNf('stoppel'),locken:friNf('locken'),lang:{...friNf('langm'),port:{h:A_FRISUR.langm.h,v:friFrei(A_FRISUR.langm.v)}},bob:friNf('bob'),
  dutt:{...friNf('dutt',friDutt),
    kampf:{kh(M,{h}){M.roh.k(17.4,-.2,2.9,2.8,h,{rand:1,h:.6});M.roh.s([[15.6,-.6,.7],[17.4,1.2,.8],[19.4,-.2,.5]],h,{rand:1,h:.72})},
      kv(M,{h}){M.k(13.2,4,5.1,5.2,h,{h:.44});for(const[a,b,mx,my]of[[13,7,16,6.8],[11.4,4.4,15.6,3.8],[8.6,2.6,13.6,.6]])M.s([[a,b,1.2],[mx,my,1.8],[17,2.4,1]],h,{rand:2,h:.54,glanz:[.4,.22,.18]});M.s([[9.6,.4,1.4],[6.6,2,1.3],[5.2,5.4,.6]],h,{rand:1,h:.6});M.s([[10.6,1,1.2],[8.6,3,1],[7.6,5,.5]],h,{rand:1,h:.56});M.s([[13.6,6,.8],[13.6,9.4,.6],[14.2,12.4,.5]],h,{rand:1,h:.5})}},
    port:{h:A_FRISUR.dutt.h,v:friFrei((M,q)=>{A_FRISUR.dutt.v(M,q);M.locks([[[330,84],[290,140],[256,200],[250,284],34],[[338,84],[304,150],[288,214],[296,270],30],[[342,84],[384,140],[414,200],[420,276],34],[[340,84],[362,150],[374,206],[366,256],28]],q,{n:8,pr:M.PK})})}},lockig:{...friNf('lockig'),karte:{l:15,pony:1}},schief:friNf('schief'),offen:friNf('offen'),
  zurueck:{...friNf('glatt'),port:{h:A_FRISUR.glatt.h,v:friZurueck}},
  kranz:{...friNf('kranzzopf',(M,o,art,h)=>{for(let i=0;i<5;i++)M.k(art==='seite'?5.6+i*1.7:3.9+i*1.8,[3,1.6,1,1.6,3][i],1.2,1,h,{rand:1,h:i&1?.62:.5})}),port:{h:A_FRISUR.kranzzopf.h,v:friFrei(A_FRISUR.kranzzopf.v)}},
  zoepfe:friNf('zoepfe',(M,o,art,h)=>{const w=lfWehen(o),b='#c8485a';if(art==='vorn')for(const x of[3.2])friZopf(M,h,[[x,9.6],[x,11.2],[x+w*.4,12.8]],1.3);if(art==='rücken')for(const x of[4,11]){friZopf(M,h,[[x,9],[x,10.8],[x,12.6],[x+w,14.2]],1.4);M.p(x-1+w,15,b,2,1)}}),
  pferd:friNf('pferd'),
  // Seiten kurz, das Deckhaar fällt zur Seite
  kante:{karte:{l:5,glatt:1},
    karteMehr(M,o,art,h){const d=friFell(o);if(art==='seite')M.v([[8.6,4.6],[12,4.6],[12,9],[9,9]],d,{h:.46});else if(art==='rücken')M.v([[3.4,6],[11.8,6],[11.4,9.4],[4,9.4]],d,{h:.46});else for(const x of[3,11])M.p(x,5,d[3],1,4);
      if(art!=='rücken')M.s(art==='seite'?[[6,3,1],[9,1.6,1.4],[12.4,3.4,.8]]:[[10.6,2,1],[6.6,1.6,1.4],[3.4,4.4,.8]],h,{rand:1,h:.6});else M.s([[4,3,1.2],[8,2,1.6],[11.4,4.6,.8]],h,{rand:1,h:.58})},
    kampf:{kh(){},kv(M,{h,o,w}){const d=friFell(o);M.k(13.8,5.6,4.4,4.8,d,{h:.46,tx:(x,y)=>(x+y)&1?-.09:.03});M.s([[13,7,.9],[13,9.6,.5]],d,{h:.44});
      for(const[a,b,mx,my,x,y,g]of[[13,3.4,16.4,2.2,19,4.8,.14],[11,2.4,15.4,.2,19.2,2,.22],[8.6,1.8,12.4,-1.8,17.4,-.4,.3]])M.s([[a,b,1.2],[mx,my,1.9],[x,y+w*.2,.6]],h,{rand:1,h:.56,glanz:[.42,g,.18]});
      M.s([[10.4,-.2,1.4],[6.8,1,1.6],[4.8,4,1],[4.6,7,.5]],h,{rand:1,h:.62,glanz:[.4,.26,.18]})}},
    port:{h(M,q){M.form([[222,300],[206,220],[232,120],[334,60],[436,120],[462,220],[436,300]],q.tief)},
      v:friFrei((M,q)=>{for(const P of FRI_SEITEN)friRasiert(M,q,P);
        M.form([[232,216],[222,160],[252,96],[334,56],[414,82],[452,136],[448,196],[424,206],[400,180],[340,166],[270,182]],q.mittel);
        M.locks([[[420,150],[446,150],[462,180],[456,232],34],[[300,66],[380,62],[446,104],[458,190],54],[[296,72],[370,84],[424,132],[436,200],50],[[330,66],[262,72],[214,120],[206,214],56],[[336,72],[276,94],[230,150],[214,254],56],[[344,76],[300,112],[256,168],[232,280],54],[[352,80],[322,126],[284,180],[254,266],48],[[362,84],[348,132],[322,178],[288,228],42],[[372,86],[376,130],[368,170],[340,206],36]],q,{n:13,pr:M.PK});
        M.glanz(q,{y:220,ry:86});M.ink([[206,214],[212,146],[252,92],[334,55],[412,78],[452,130],[462,200]],4)})}},
  // Mittelscheitel, kinnlang
  vorhang:{karte:{l:10},
    karteMehr(M,o,art,h){if(art==='vorn')for(const d of[-1,1])M.s([[7.5+d*.6,1.6,.9],[7.5+d*3.4,3.6,1.2],[7.5+d*4.2,8,1],[7.5+d*3.8,10.6,.5]],h,{rand:1,h:d<0?.6:.5})},
    kampf:{kh(M,{h,w,z}){M.s([[14.6,4,3.8],[16.4+z*.3,8.6,3],[16.2+z*.6+w*.4,12.4,1.4],[17+z+w*.5,14,.5]],h,{h:.4,glanz:[.4,.2,.14]})},
      kv(M,{h,w}){M.k(13,4,5.3,5.2,h,{h:.44});M.s([[12,-.4,1.5],[15.8,.6,2],[17.6,5,1.6],[17+w*.3,9.6,.7]],h,{rand:1,glanz:[.38,.3,.18]});M.s([[11.4,.6,1.4],[14.2,3.6,1.7],[14.4,8,1.4],[13.2+w*.3,12.4,.5]],h,{rand:1,h:.56,glanz:[.42,.22,.15]});M.s([[11,-.2,1.4],[7.2,1.4,1.5],[4.8,5.2,1.1],[4.6+w*.2,9.6,.5]],h,{rand:1,h:.6,glanz:[.4,.3,.17]})}},
    port:{h(M,q){aHinten(M,q,448,390);M.locks(friSpiegel([[[232,250],[208,320],[212,390],[232,436],58],[[250,300],[236,370],[250,432],44]]),q,{h:1,n:12,pr:M.PS})},
      v:friFrei((M,q)=>{aKappe(M,q,A_KAPPE.map(p=>p[1]===150?[334,178]:p));M.locks(friSpiegel([[[334,60],[250,86],[196,180],[204,300],[232,404],58],[[333,66],[266,106],[218,200],[214,310],[242,380],52],[[332,72],[284,120],[240,200],[218,290],[226,340],46],[[332,76],[302,126],[266,186],[234,240],[222,286],38]]),q,{n:14,pr:M.PK});M.glanz(q,{y:230});M.ink(A_UM,4)})}},
  // eng geflochtene Reihen, Seiten kurz, hinten ein dicker Zopf
  reihen:{karte:{l:6,glatt:1},
    karteMehr(M,o,art,h){const d=friFell(o),w=lfWehen(o),b='#c08040';
      if(art==='seite'){M.v([[7.6,4.8],[12,4.8],[12,9],[9,9]],d,{h:.46});for(let i=0;i<5;i++)M.k(4.8+i*1.7,[2.8,1.8,1.4,2,3.2][i],1.3,1.1,h,{rand:1,h:i&1?.64:.5});friZopf(M,h,[[12.2,6],[12.6,8],[12.8+w,10],[12.8+w,12]],1.4);M.p(12+w,13,b,2,1)}
      else if(art==='rücken'){M.v([[3.4,3],[11.8,3],[11.4,9.4],[4,9.4]],d,{h:.46});friZopf(M,h,[[7.5,1.6],[7.5,3.4],[7.5,5.4],[7.5,7.4],[7.5,9.6],[7.5+w*.5,11.6],[7.5+w,13.6]],1.7);M.p(7+w,15,b,2,1)}
      else{for(const x of[3,11])M.p(x,4,d[3],1,5);for(const x of[5.4,7.6,9.8])friZopf(M,h,[[x,3.6],[x,2],[x,.8]],1.1)}},
    kampf:{kh(M,{h,w,z}){friZopf(M,h,[[17.6,7],[18.6+z*.3,9.6],[19+z*.7+w*.3,12.2],[19+z*1.2+w*.6,14.8],[18.8+z*1.7+w,17.4-z*.2],[18.8+z*2.1+w,19.6-z*.5]],2.1);const x=18.8+z*2.4+w,y=21.4-z*.7;friBand(M,x,y,'#c08040');M.s([[x,y+2.2,1],[x+.5,y+4,.5]],h)},
      kv(M,{h,o}){const d=friFell(o);M.k(13.4,5,4.8,5.2,d,{h:.48,tx:(x,y)=>(x+y)&1?-.09:.03});M.s([[13,7,.9],[13,10,.5]],d,{h:.44});
        for(const L of[[[8.4,3],[10.6,2.4],[12.8,2.6],[15,3.4],[17,5]],[[6.4,2.6],[8,.8],[10.4,-.2],[12.8,-.2],[15.2,.6],[17.2,2.6]]])L.forEach(([x,y],i)=>M.k(x,y,1.5,1.2,h,{rand:1,h:i&1?.64:.5}))}},
    port:{h(M,q){M.form([[222,300],[206,220],[232,120],[334,60],[436,120],[462,220],[436,300]],q.tief);M.zopf([[446,250],[490,320],[494,410],[470,500]],66,q,7);M.lock([[470,512],[474,546],[456,590]],44,q,{n:7});M.form([[442,498],[470,506],[498,498],[496,520],[470,526],[444,518]],'#c08040');M.ink([[442,498],[470,506],[498,498],[496,520],[470,526],[444,518],[442,498]],2.6)},
      v(M,q){for(const P of FRI_SEITEN)friRasiert(M,q,P);M.form([[240,206],[232,150],[268,88],[334,58],[400,88],[436,150],[430,206],[392,184],[334,176],[276,184]],q.tief);
        for(const[P,w]of[[[[254,206],[246,150],[272,100],[312,64]],36],[[[414,206],[422,150],[396,100],[356,64]],36],[[[294,188],[288,140],[304,96],[326,62]],38],[[[374,188],[380,140],[364,96],[342,62]],38],[[[334,182],[334,140],[334,98],[334,60]],40]])M.zopf(P,w,q,5);
        M.ink([[232,206],[230,146],[266,88],[334,56],[402,88],[438,146],[436,206]],4)}}},
  // Haar am Hinterkopf zusammengebunden, der Rest offen
  knoten:{karte:{l:11,glatt:1},
    karteMehr(M,o,art,h){if(art==='seite')M.k(12.4,3.6,1.9,1.8,h,{rand:1,h:.6});else if(art==='rücken')M.k(7.5,4,2.3,2.2,h,{rand:1,h:.62});else M.k(7.5,.4,1.8,1.4,h,{rand:1,h:.6})},
    kampf:{kh(M,{h,w,z}){M.s([[14.6,6,3.4],[16.2+z*.3,10,2.8],[16.4+z*.7+w*.4,13.6,1.5],[17+z*1.1+w*.6,15.6,.5]],h,{h:.4,glanz:[.4,.2,.14]})},
      kv(M,{h}){NF_HAAR.glatt.kv(M,{h,w:0});M.roh.k(18,2.2,2.3,2.2,h,{rand:1,h:.6});M.roh.s([[16.8,2,.6],[18,3.4,.6],[19.4,2.2,.5]],h,{rand:1,h:.72})}},
    port:{h(M,q){aHinten(M,q,452,400);M.locks(friSpiegel([[[230,270],[204,350],[214,430],[196,480],56],[[246,320],[234,400],[246,470],46]]),q,{h:1,n:12,pr:M.PS});const K=[[298,74],[302,42],[334,28],[368,42],[372,74],[334,90]];M.form(K,M.lin(290,0,390,70,[[0,q.hell],[.5,q.mittel],[1,q.dunkel]]));M.locks([[[300,70],[312,42],[342,34],[366,56],20],[[304,78],[330,54],[354,50],[371,70],18]],q,{n:6,pr:t=>Math.sin(Math.PI*Math.min(1,.12+t*.8))});M.ink([...K,K[0]],3.6)},
      v(M,q){friZurueck(M,q);M.locks([[[238,230],[208,290],[216,360],[204,420],20],[[430,230],[460,290],[452,360],[464,420],20]],q,{n:5})}}},
  // kurz und fransig, zur Seite gestrichen
  fransig:{karte:{l:7,pony:1},
    karteMehr(M,o,art,h){if(art==='rücken')for(const x of[4.6,7.5,10.4])M.s([[x,7,1],[x+(x-7.5)*.2,10,.5]],h,{rand:1,h:.52});else if(art==='seite')M.s([[10.8,6,1.1],[12.6,8.8,.5]],h,{rand:1,h:.52});else M.s([[10.4,1.8,1.1],[6.6,2.6,1.3],[3.8,6,.6]],h,{rand:1,h:.64})},
    kampf:{kh(){},kv(M,{h,w}){M.k(13.2,4,5.1,5,h,{h:.44});for(const[a,b,x,y]of[[15.6,6,18.4,9.6],[14.6,8,16.6,12],[16.4,3.6,19.4,5.6]])M.s([[a,b,1.7],[(a+x)/2,(b+y)/2,1.3],[x+w*.3,y,.5]],h,{rand:1,h:.52});
      M.s([[13.8,5,1.3],[13.8,8.6,1],[12.8,11,.5]],h,{rand:1,h:.48});M.s([[14.4,-.4,1.5],[10,-.6,1.9],[6.4,2,1.5],[4.6,6.6,.5]],h,{rand:1,h:.6,glanz:[.4,.3,.18]});M.s([[14,1,1.3],[10.4,2,1.5],[8,5.6,.5]],h,{rand:1,h:.56});M.s([[13,-.6,1.4],[16.6,.8,1.8],[18.4,3.4,.7]],h,{rand:1,h:.56,glanz:[.4,.26,.18]})}},
    port:{h(M,q){aHinten(M,q,436,340);M.locks(friSpiegel([[[226,270],[204,320],[196,366],44],[[240,310],[226,360],[232,404],40]]),q,{h:1,n:8,pr:M.PS})},
      v(M,q){aKappe(M,q,A_KAPPE);M.locks([[[446,180],[470,240],[462,300],[484,342],42],[[440,220],[454,290],[440,350],34],[[224,190],[200,250],[208,310],[190,356],42],[[230,230],[216,290],[228,352],34]],q,{n:8});
        M.locks([[[392,64],[440,92],[470,170],[466,270],54],[[388,70],[424,116],[446,190],[444,290],50],[[384,62],[290,70],[216,130],[200,250],62],[[384,68],[298,94],[234,160],[212,290],60],[[386,74],[318,118],[262,186],[238,300],56],[[388,78],[340,134],[296,196],[266,280],50],[[390,80],[364,144],[334,204],[306,268],46],[[392,82],[388,146],[376,200],[350,254],40],[[394,82],[408,146],[412,206],[396,264],38]],q,{n:13,pr:M.PK});M.glanz(q,{y:226});M.ink(A_UM,4)}}},
  // ein dicker, lockerer Zopf fällt über die Schulter nach vorn
  schulterzopf:{karte:{l:8,pony:1},
    karteMehr(M,o,art,h){const w=lfWehen(o),b='#4f9b62';if(art==='seite'){friZopf(M,h,[[10.4,8.6],[9.6,10.6],[9.2,12.6],[9+w*.5,14.6]],1.7);M.p(8+w*.5,16,b,3,1)}else if(art==='vorn'){friZopf(M,h,[[11.6,8],[11.6,10],[11,12],[10.6+w*.4,14]],1.6);M.p(10,15.4,b,2,1)}else M.s([[4,6,1.4],[7,9,1.8],[11.6,9.6,1.2]],h,{rand:1,h:.54})},
    kampf:{kh(M,{h}){M.k(15.2,6.6,4.2,5.8,h,{h:.4})},
      kv(M,{h,w}){M.k(13,3.8,5.5,5.4,h,{h:.46});M.s([[11,-.8,1.5],[15.4,0,2],[18,4.4,1.8],[16.6,9.4,1.2]],h,{rand:1,glanz:[.35,.3,.18]});M.s([[11.6,-.4,1.4],[8,.6,1.8],[5.8,4,1.3],[5,8.4,.5]],h,{rand:1,glanz:[.45,.32,.16]});M.s([[11.4,.8,1.2],[10,3,1.2],[8.6,5.2,.5]],h,{rand:1,h:.56});
        friZopf(M,h,[[15.6,10],[15.4,12.6],[14.6,15],[14,17.4],[13.8+w*.4,19.8]],2.3);friBand(M,13.8+w*.5,22,'#4f9b62');M.s([[14+w*.5,24,1.2],[14.4+w*.8,26.4,.5]],h)}},
    port:{h(M,q){aHinten(M,q,452,400);M.locks([[[440,240],[472,320],[456,400],[430,450],80],[[226,290],[210,350],[226,410],34]],q,{h:1,n:14,pr:M.PS})},
      v(M,q){aKappe(M,q,A_KAPPE);M.lock([[440,160],[472,250],[466,330],[446,392]],58,q,{n:14,pr:friB});M.lock([[230,170],[200,250],[204,330],[194,400]],36,q,{n:8});aScheitel(M,q,A_PONY);
        M.zopf([[452,366],[456,430],[432,494],[404,560]],84,q,6);M.lock([[402,572],[396,604],[412,640]],58,q,{n:9});const B=[[368,556],[402,566],[436,570],[432,592],[400,588],[368,578]];M.form(B,'#4f9b62');M.ink([...B,B[0]],2.6)}}},
  // oben zurückgenommen und mit einer Schleife gebunden, unten lang
  schleife:{ohneSchmuck:1,karte:{l:16,pony:1},
    karteMehr(M,o,art){const b='#c8485a';if(art==='rücken'){M.v([[7.5,6],[3.6,4],[3.6,8]],heRamp(b),{h:.62});M.v([[7.5,6],[11.6,4],[11.6,8]],heRamp(b),{h:.52});M.p(7,5,'#ffd0d4',1,2)}else if(art==='seite'){M.v([[11,4.4],[14,2.6],[14,6.4]],heRamp(b),{h:.6});M.p(11,4,'#ffd0d4')}else{M.p(11,1,b,3,2);M.p(12,1,'#ffd0d4')}},
    kampf:{kh(M,c){NF_HAAR.offen.kh(M,c)},
      kv(M,{h,w}){M.k(13,3.8,5.4,5.3,h,{h:.46});M.s([[13,5,1.6],[15.2,8.4,1.6],[14.8+w*.3,12,1.2],[14.4+w*.4,15.6,.5]],h,{rand:1,h:.5});M.s([[7.6,.6,1.3],[11.6,-.4,1.8],[16,2,1.4]],h,{rand:1,h:.58,glanz:[.45,.3,.18]});M.s([[8.4,2.4,1.1],[12,2,1.5],[16,3.4,1]],h,{rand:1,h:.54});for(const x of[6.2,8.4])M.s([[x+1.4,.4,1.2],[x,3,1],[x-.6,5.4,.5]],h,{h:.6});
        const b=heRamp('#c8485a');M.v([[16.6,3],[19.6,-.4],[20.4,3.4]],b,{rand:1,h:.66});M.v([[16.6,3],[20.2,4],[18.4,7.4]],b,{rand:1,h:.54});M.p(16,2,'#ffd0d4',2,2)}},
    port:{h(M,q){aLang(M,q,600,.6)},
      v(M,q){aKappe(M,q,A_KAPPE);M.locks(friSpiegel([[[236,250],[204,340],[212,440],[190,560],46]]),q,{n:14});
        M.locks([[[236,250],[214,190],[260,120],[400,90],50],[[432,250],[454,190],[446,140],[420,96],46]],q,{n:12,pr:t=>Math.min(1,.4+t*2)*Math.pow(1-t,.3)});
        aScheitel(M,q,[[[336,62],[282,96],[240,170],[226,276],50],[[344,62],[398,96],[434,170],[442,276],50],[[337,72],[300,128],[272,200],[264,284],46],[[345,72],[380,128],[406,200],[410,284],46],[[340,78],[326,140],[308,206],[304,276],42],[[343,78],[356,140],[366,206],[362,276],40]]);friSchleife(M,440,140,34,'#c8485a')}}},
  // lange Wellen, alles auf eine Seite gelegt
  wellen:{karte:{l:13},
    karteMehr(M,o,art,h){const w=lfWehen(o);if(art==='vorn')M.s([[11,4,1.2],[12.6,8,1.5],[10.8,12,1.4],[12.4+w*.4,16,.6]],h,{rand:1,h:.56,glanz:[.4,.24,.15]});else if(art==='seite')M.s([[10.6,5,1.4],[9,9,1.5],[10.8,13,1.4],[9.6+w,16.6,.6]],h,{rand:1,h:.58,glanz:[.4,.24,.15]});else M.s([[11,6,1.4],[12.6,10,1.6],[11,14,1.4],[12.4+w,17.6,.6]],h,{rand:1,h:.56})},
    kampf:{kh(M,{h,w,z}){M.s([[14.4,4,4],[17.6+z*.3,9,3.4],[15.6+z*.7+w*.4,14,3.2],[18.4+z*1.3+w*.8,19-z*.2,2],[17+z*1.8+w,23-z*.5,.5]],h,{h:.42,glanz:[.42,.2,.14]})},
      kv(M,{h,w}){M.k(13,3.8,5.4,5.3,h,{h:.46});M.s([[8.4,-.4,1.4],[13,-1,2],[17.2,2.4,1.9],[17,7.6,1.2]],h,{rand:1,h:.58,glanz:[.38,.32,.18]});M.s([[8.6,.8,1.3],[12.6,1.6,1.7],[15,5.4,1.9],[13.6,10,1.9],[15.6+w*.2,14.4,1.7],[13.8+w*.4,18.6,1.1],[14.6+w*.6,21.6,.5]],h,{rand:1,h:.56,glanz:[.3,.26,.12]});M.s([[8.4,-.2,1.1],[6,1.4,1.1],[5,4.2,.5]],h,{rand:1,h:.62})}},
    port:{h(M,q){aHinten(M,q,452,400);M.locks([[[440,190],[508,290],[462,390],[528,490],[480,600],92],[[430,260],[474,360],[436,450],[486,540],[446,640],88],[[226,280],[212,340],[232,400],34]],q,{h:1,n:16,pr:M.PS})},
      v(M,q){aKappe(M,q,A_KAPPE);M.locks([[[448,170],[494,270],[446,360],[498,460],[450,570],[470,640],62],[[436,230],[462,320],[424,410],[460,500],[424,600],52]],q,{n:16,pr:t=>Math.min(1,.5+t*2)*Math.pow(1-t,.45)});
        aScheitel(M,q,[[[284,62],[226,96],[200,170],[206,300],54],[[290,60],[400,72],[462,150],[468,300],66],[[286,70],[244,124],[222,200],[216,280],46],[[292,70],[384,96],[444,180],[462,320],62],[[294,76],[364,124],[416,200],[448,310],58],[[294,80],[344,140],[384,204],[424,276],48],[[290,80],[318,144],[344,196],[384,240],42],[[286,78],[266,136],[248,190],[238,244],36]])}}},
  // lang und glatt, stumpf geschnitten: gerader Pony und kinnlange Seiten
  gerade:{karte:{l:18,pony:1},
    karteMehr(M,o,art,h){if(art==='vorn'){for(const x of[3.4,11.6]){M.s([[x,5,.9],[x,10.4,.9]],h,{rand:1,h:x<5?.62:.5});M.p(x-1,11,h[1],2,1)}M.ln(4,5,11,5,h[2])}else if(art==='seite'){M.s([[7.6,4,.9],[7.4,10.4,.9]],h,{rand:1,h:.6});M.p(7,11,h[1],2,1)}},
    kampf:{kh(M,{h,w,z}){M.s([[14.4,4,4],[16.6+z*.3,10,3.9],[17+z*.8+w*.4,16,3.6],[17+z*1.5+w*.8,22-z*.3,3]],h,{h:.4,glanz:[.3,.24,.1]});M.ln(14.4+z*1.5+w*.8,25-z*.3,20+z*1.5+w*.8,25-z*.3,h[1])},
      kv(M,{h,w}){M.k(13,3.8,5.5,5.4,h,{h:.46});M.s([[11,-1,1.5],[15.6,0,2],[18,4.4,1.8],[17.8,10,1.2]],h,{rand:1,glanz:[.4,.32,.14]});M.s([[13.4,3,1.8],[14.4,7.4,1.8],[14.2+w*.2,12.6,1.7]],h,{rand:1,h:.54,glanz:[.35,.26,.12]});M.ln(12.6,14,15.8,14,h[1]);
        for(const x of[5.6,7.4,9.2,11])M.s([[x+1.8,-.2,1.1],[x+.5,2.6,1.1],[x+.2,4.8,.8]],h,{h:.56,glanz:[.5,.24,.16]})}},
    port:{h(M,q){M.form([[206,300],[190,190],[240,96],[334,56],[430,96],[478,190],[490,340],[496,608],[172,608],[178,340]],q.tief);M.locks(friSpiegel([[[226,190],[184,310],[180,450],[178,612],70],[[232,260],[208,390],[204,500],[208,616],72],[[250,320],[240,440],[242,530],[244,620],66]]),q,{h:1,n:16,pr:friB})},
      v(M,q){aKappe(M,q,A_KAPPE);M.locks(friSpiegel([[[244,140],[200,220],[196,330],[204,424],56]]),q,{n:14,pr:friB});M.locks(friSpiegel([[[332,60],[254,92],[204,170],[200,290],58]]),q,{n:12,pr:M.PK});
        M.locks([...friSpiegel([[[270,112],[238,180],[228,240],[230,284],42],[[292,106],[262,176],[254,236],[256,287],40],[[312,102],[288,170],[282,232],[284,288],38],[[326,100],[312,170],[310,232],[310,289],36]]),[[334,100],[334,170],[334,232],[334,290],34]],q,{n:8,pr:A_G,iw:2});M.glanz(q,{y:256,ry:88,rx:116,al:.9});M.ink(A_UM,4)}}},
  // zwei lose, hoch gebundene Schwänze
  schwaenze:{karte:{l:7,pony:1},
    karteMehr(M,o,art,h){const w=lfWehen(o),b='#4a5a8a';if(art==='seite'){M.s([[11,3.4,1.2],[13.6+w*.4,6.6,1.6],[13.2+w,11.4,1.2],[14+w*1.4,14.6,.5]],h,{rand:1,h:.56,glanz:[.4,.24,.15]});M.p(11,3,b,1,2)}else for(const d of[-1,1]){M.s([[7.5+d*3.8,3.6,1.1],[7.5+d*6.4,6.6,1.5],[7.5+d*6.2+w*.4,11,1.2],[7.5+d*7+w*.6,14,.5]],h,{rand:1,h:d<0?.62:.5,glanz:[.4,.24,.15]});M.p(7+d*4,3,b,1,2)}},
    kampf:{kh(M,{h,w,z}){M.s([[16,2.6,1.6],[20+z*.3,6,2.6],[20+z*.8+w*.4,12,2.6],[18.8+z*1.3+w*.8,17-z*.2,1.6],[20.4+z*1.8+w,20.4-z*.5,.5]],h,{h:.46,glanz:[.4,.24,.13]})},
      kv(M,{h,w,z}){NF_HAAR.zoepfe.kh(M,{h});M.k(13,3.8,5.4,5.3,h,{h:.46});M.s([[10,-.8,1.5],[14.6,0,2.1],[17,3.6,1.3]],h,{rand:1,glanz:[.35,.3,.18]});for(const x of[6.2,8.4,10.8])M.s([[x+1.4,.4,1.2],[x+.2,2.8,1.2],[x-.4,5,.6]],h,{h:.54,glanz:[.5,.2,.15]});M.s([[13.6,5,1.2],[13.6,9,.9],[13,12,.5]],h,{rand:1,h:.5});
        M.s([[16,4.6,1.3],[17.6+z*.2,8.6,1.9],[16.8+z*.6+w*.4,13,1.6],[17.8+z+w*.6,16.6,.5]],h,{rand:1,h:.58,glanz:[.35,.26,.14]});M.p(15,3,'#4a5a8a',2,2);M.p(15,3,'#a0b4e8')}},
    port:{h(M,q){aHinten(M,q,440,350);for(const s of[-1,1]){const p=(a,b)=>[334+s*a,b];M.locks([[p(118,150),p(196,190),p(190,320),p(160,430),p(196,540),104],[p(120,160),p(230,230),p(214,360),p(212,460),p(242,520),64],[p(116,170),p(160,280),p(146,400),p(130,500),58]],q,{h:1,n:16,pr:M.PS})}},
      v(M,q){aKappe(M,q,A_KAPPE);M.locks(friSpiegel([[[226,190],[204,260],[212,330],[202,400],30]]),q,{n:7});aScheitel(M,q,A_PONY);for(const s of[-1,1]){const p=(a,b)=>[334+s*a,b],B=[p(112,132),p(136,124),p(148,166),p(124,176)];M.form(B,'#4a5a8a');M.ink([...B,B[0]],2.8);M.ink([p(124,134),p(134,166)],3,'#a0b4e8',.8)}}}}
};
// Bauarten in die Form der Kampffiguren bringen; Kaelas helle Spitzen und Hasels goldene bleiben
const friKampf=(V,o)=>{const kaela=o.pid==='kaela',hasel=o.pid==='hasel',h=kaela?kaHaar(o.hair).o:null,bis=kaela?kaHaar(o.hair).l:hasel?HA_GOLD:null,um=(M,c,fn)=>{const C=h?{...c,h}:c;fn(bis?friPinsel(M,-99,1,bis):M,C)};
  return{hinten(M,c){um(M,c,(m,c)=>V.kampf.kh(m,c))},vorn(M,c){um(M,c,(m,c)=>V.kampf.kv(m,c));if(!V.ohneSchmuck&&FRI_SCHMUCK[o.pid])FRI_SCHMUCK[o.pid].kampf(M)}}};
// Was zu einer Figur gehört, egal wie das Haar fällt
const FRI_SCHMUCK={
  lyra:{port(M){aBlume(M,436,148,18,'#ffffff')},kampf(M){M.p(15,2,'#ffffff',3,1);M.p(16,1,'#ffffff',1,3);M.p(16,2,'#ffd050')},karte(){}},// die Blüte auf der Karte malt heKarteHaar
  ivette:{port(M){aBlume(M,440,146,19,'#6ab4ff')},kampf(M){M.p(15,1,'#7ab0ff',2,2);M.p(15,1,'#e0f0ff')},karte(M,art){if(art!=='rücken')M.p(10,3,'#7ab0ff',2,2)}},
  hasel:{port(M){haZweig(M,[[404,86],[442,122],[470,190]],8);haZweig(M,[[436,116],[470,96],[486,64]],6);for(const[x,y,r,l,f]of[[486,66,-1.2,40],[474,92,-.1,34,'#9cc84e'],[448,130,-2.5,38],[462,160,.2,42,'#9cc84e'],[470,188,1.2,38,'#e0a840'],[410,92,-2.2,34]])haBlatt(M,x,y,r,l,f)},
    kampf(M){M.ln(13,-1,18,1,'#6a4426');HA_BLATT(M,17,-1);HA_BLATT(M,14,-2,-1);HA_BLATT(M,18,1)},karte(M,art){const x=art==='seite'?9:9.6;HA_BLATT(M,x,1);HA_BLATT(M,x+1.4,2.4)}}
};

/* ---------- Welche fünf es für wen gibt ---------- */
const FRI_WAHL={
  kael:[['scheitel','Seitenscheitel','Side Parting'],['kante','Kurze Seiten','Short Sides'],['vorhang','Mittelscheitel','Middle Parting'],['soldat','Soldatenschnitt','Soldier’s Cut'],['knoten','Halber Knoten','Half Knot']],
  kaela:[['bob','Kinnlang','Chin-Length'],['schulterzopf','Schulterzopf','Shoulder Braid'],['schleife','Mit Schleife','With a Bow'],['pferd','Pferdeschwanz','Ponytail'],['fransig','Kurz und fransig','Short and Choppy']],
  lyra:[['wellen','Lange Wellen','Long Waves'],['dutt','Hoher Knoten','High Bun'],['kranz','Flechtkranz','Braided Crown'],['fransig','Kurz und fransig','Short and Choppy'],['schwaenze','Zwei Schwänze','Pigtails']],
  brann:[['stoppel','Stoppeln','Buzz Cut'],['reihen','Flechtreihen','Braided Rows'],['zurueck','Zurückgekämmt','Combed Back'],['kante','Kurze Seiten','Short Sides'],['locken','Locken','Curls']],
  cassian:[['stoppel','Stoppeln','Buzz Cut'],['kante','Kurze Seiten','Short Sides'],['locken','Locken','Curls'],['vorhang','Mittelscheitel','Middle Parting'],['zurueck','Zurückgekämmt','Combed Back']],
  ivette:[['gerade','Lang und gerade','Long and Straight'],['zoepfe','Zwei Zöpfe','Two Braids'],['dutt','Hoher Knoten','High Bun'],['schleife','Mit Schleife','With a Bow'],['fransig','Kurz und fransig','Short and Choppy']],
  morla:[['gerade','Lang und gerade','Long and Straight'],['wellen','Seitliche Wellen','Side Waves'],['schulterzopf','Schulterzopf','Shoulder Braid'],['bob','Kinnlang','Chin-Length'],['kranz','Flechtkranz','Braided Crown']],
  sigrun:[['reihen','Flechtreihen','Braided Rows'],['kante','Kurze Seiten','Short Sides'],['offen','Lang und offen','Long and Loose'],['kranz','Flechtkranz','Braided Crown'],['pferd','Pferdeschwanz','Ponytail']],
  serana:[['schief','Schräger Pony','Slanted Fringe'],['bob','Kinnlang','Chin-Length'],['pferd','Pferdeschwanz','Ponytail'],['lockig','Lange Locken','Long Curls'],['schwaenze','Zwei Schwänze','Pigtails']],
  tarek:[['lang','Offen','Worn Loose'],['soldat','Kurz geschnitten','Cut Short'],['kante','Kurze Seiten','Short Sides'],['reihen','Flechtreihen','Braided Rows'],['knoten','Halber Knoten','Half Knot']],
  hasel:[['lockig','Lange Locken','Long Curls'],['zoepfe','Zwei Zöpfe','Two Braids'],['schulterzopf','Schulterzopf','Shoulder Braid'],['fransig','Kurz und fransig','Short and Choppy'],['schleife','Mit Schleife','With a Bow']],
  levin:[['scheitel','Seitenscheitel','Side Parting'],['locken','Locken','Curls'],['vorhang','Mittelscheitel','Middle Parting'],['kante','Kurze Seiten','Short Sides'],['knoten','Halber Knoten','Half Knot']]
};
for(const k in FRI_WAHL)for(const[,de,en]of FRI_WAHL[k])I18N_D[de]=en;
for(const k in LK)if(FRI_WAHL[LK[k].pid])Object.defineProperty(LK[k],'fri',{enumerable:true,configurable:true,get(){return S&&S.fri&&S.fri[this.pid||k]||undefined}});
// Die Vorschau eines Spielstands zeigt dessen Frisuren, nicht die des laufenden Spiels
{const alt=svLook;svLook=function(m,st){const l=alt(m,st);return{...l,fri:st.fri&&st.fri[l.pid]||undefined}}}
