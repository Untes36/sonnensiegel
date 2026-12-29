// Sunseal · Fünf weitere Frisuren je Held beim Barbier: acht feminine für die Frauen, fünf für die Männer
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach frisuren.js, vor barbier.js und start.js).
/* Bauarten wie in frisuren.js (port, kampf, karte, karteMehr). FRI_TON = Farbe der Bänder und Blüten je Held.
   Die neuen Frisuren hängen hinten an FRI_WAHL an (Nummer 6 bis 10), damit gespeicherte Frisuren bleiben, wie sie sind. */
const FRI_TON={kaela:'#3f8fc4',lyra:'#f4f0fa',ivette:'#6ab4ff',morla:'#e07ab0',sigrun:'#c8485a',serana:'#3a9a8a',hasel:'#f0a0b8',kael:'#b8343c',brann:'#6a4a30',cassian:'#2f5aa8',tarek:'#5a4a86',levin:'#c86a34'};
const friTon=o=>FRI_TON[o&&(o.pid||o.id)]||'#c8485a';

/* ---------- Bausteine ---------- */
// Punkt links oder rechts der Gesichtsmitte im Porträt
const friP=s=>(a,b)=>[334+s*a,b];
// Eine gedrehte Locke: schräge Ringe, die nach unten schmaler werden
function friRingel(M,P,w,q,n){const L=M.cr(P,20),m=L.length-1;
  for(let k=n-1;k>=0;k--){const i=Math.round((k+.5)/n*m),[a,b]=L[i],t=k/n,r=w*(1-t*.42)/2,h=m?Math.hypot(L[m][0]-L[0][0],L[m][1]-L[0][1])/n*.86:16;
    const F=[[a-r,b-h*.1],[a-r*.5,b-h*.62],[a+r*.5,b-h*.7],[a+r,b-h*.3],[a+r*.9,b+h*.3],[a+r*.2,b+h*.62],[a-r*.7,b+h*.62]];
    M.form(F,M.lin(a-r,b-h*.5,a+r,b+h*.6,[[0,q.mittel],[.4,q.hell],[.7,q.mittel],[1,q.dunkel]]));
    M.ink([[a-r*.7,b+h*.1],[a,b-h*.16],[a+r*.75,b-h*.1]],2,q.spitze,.55);M.ink([[a-r*.6,b+h*.42],[a+r*.1,b+h*.26],[a+r*.8,b+h*.1]],1.6,q.tief,.5);M.ink([...F,F[0]],2.4,M.INK,.95,()=>1)}
  const[a,b]=L[m];M.lock([[a-2,b-6],[a+5,b+8],[a-4,b+22]],w*.4,q,{n:3})}
// Gedrehter Knoten
function friSchnecke(M,x,y,r,q,s=1){const K=[];for(let i=0;i<12;i++){const t=i/12*6.283;K.push([x+Math.cos(t)*r,y+Math.sin(t)*r*.92])}M.form(K,M.rad(x-r*.3,y-r*.4,r*1.7,[[0,q.hell],[.5,q.mittel],[1,q.dunkel]]));
  for(const[k,al]of[[.78,.9],[.52,.9],[.26,.9]]){const P=[];for(let i=0;i<=9;i++){const t=(i/9*4.6+k*5)*s;P.push([x+Math.cos(t)*r*(k-.02*i),y+Math.sin(t)*r*(k-.02*i)*.92])}M.ink(P,3,q.tief,al);M.ink(P.map(([a,b])=>[a-2,b-3]),2,q.spitze,.6)}
  M.ink([...K,K[0]],3.6,M.INK,1,()=>1)}
// Haarband, das glatt über den Kopf läuft
function friReif(M,c,y=0){const O=[[208,232+y],[226,160+y],[272,106+y],[336,86+y],[400,106+y],[444,160+y],[460,232+y]],U=[[446,236+y],[430,172+y],[392,128+y],[336,110+y],[280,128+y],[240,172+y],[222,236+y]];M.x.save();M.path([...M.cr(O),...M.cr(U)],1);M.x.fillStyle=M.lin(220,90,440,240,[[0,aMix(c,'#ffffff',.4)],[.5,c],[1,aMix(c,'#200820',.4)]]);M.x.fill();M.x.restore();M.ink(O,3.4);M.ink(U,2.8);M.ink(O.map(([a,b])=>[a+(334-a)*.05,b+7]),2.4,'#ffffff',.5)}
const friPerle=(M,x,y,r)=>{const c=M.x;c.beginPath();c.arc(x,y,r+1.8,0,7);c.fillStyle=M.INK;c.fill();c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=M.rad(x-r*.35,y-r*.4,r*1.7,[[0,'#ffffff'],[.45,'#f4eef4'],[1,'#a898b8']]);c.fill()};
// Scheitel in der Mitte, die Strähnen fallen weich nach außen; auf ihnen liegt der Schmuck
const FRI_WEICH=[...friSpiegel([[[334,60],[252,86],[200,176],[214,262],[190,344],60],[[333,68],[266,108],[222,184],[222,254],[204,306],54],[[332,76],[284,124],[242,190],[222,244],44]])];
// Pony zur Seite, für Knoten und Schwänze
const FRI_LOSE=[[[350,62],[270,84],[214,160],[206,290],58],[[354,62],[424,92],[462,176],[460,300],58],[[350,70],[282,110],[236,180],[222,276],52],[[356,72],[412,120],[444,196],[448,290],50],[[352,76],[304,130],[268,196],[246,262],48],[[354,78],[328,138],[300,202],[284,258],42]];
// Kampf: Kopf mit Scheitel und Pony; frei = Stirn bleibt offen
const friKopf=(M,h,frei)=>{M.k(13,3.8,5.4,5.3,h,{h:.46});M.s([[11,-.8,1.5],[15.2,-.1,2],[17.8,4.2,1.7]],h,{rand:1,glanz:[.36,.32,.18]});
  if(frei){M.s([[11.4,-.4,1.3],[7.6,.8,1.4],[5.4,3.6,.7]],h,{rand:1,h:.61,glanz:[.42,.3,.16]});M.s([[11.8,.8,1.2],[9.4,2.4,1],[7.6,3.8,.5]],h,{rand:1,h:.55})}
  else{M.s([[11.6,-.4,1.4],[8,.6,1.8],[5.8,4,1.3],[5.2,7.4,.5]],h,{rand:1,glanz:[.45,.32,.16]});M.s([[11.4,.8,1.2],[10,3,1.2],[8.6,5.2,.5]],h,{rand:1,h:.56})}};
const friBluete=(M,x,y,c)=>{M.p(x-1,y,c,3,1);M.p(x,y-1,c,1,3);M.p(x,y,'#ffd050')};
const friBogen=(M,x,y,c)=>{const b=heRamp(c);M.v([[x,y],[x+2.8,y-3.2],[x+3.4,y+.4]],b,{rand:1,h:.66});M.v([[x,y],[x+3.2,y+1.2],[x+1.4,y+4.4]],b,{rand:1,h:.52});M.p(x-1,y-1,gbMix(c,'#ffffff',.6),2,2)};

Object.assign(FRI,{
  /* ===== Für die Frauen ===== */
  // lange, volle Wellen auf beiden Seiten
  wallend:{karte:{l:18},
    karteMehr(M,o,art,h){const w=lfWehen(o),W=(x,d,k)=>M.s([[x,5,1.2],[x+d*1.5,8.6,1.6],[x+d*.2,12,1.5],[x+d*1.6+w*.4,15.4,1.1],[x+d*.6+w*.6,17.6,.5]],h,{rand:1,h:k,glanz:[.4,.26,.15]});
      if(art==='seite')W(10.4,1,.56);else{W(3.8,-1,.62);W(11.2,1,.5);if(art==='rücken')W(7.2,.6,.56)}},
    kampf:{kh(M,{h,w,z}){M.s([[14.4,4,4.2],[18.4+z*.3,9.4,3.7],[15.8+z*.7+w*.4,14.4,3.6],[19.4+z*1.3+w*.8,19.6-z*.2,2.6],[17+z*1.8+w,24-z*.5,.6]],h,{h:.41,glanz:[.42,.22,.14]});M.s([[17,6,1.6],[20.4+z*.4,11,1.7],[18.4+z+w*.5,16,1.4],[20.6+z*1.6+w,21,.5]],h,{rand:1,h:.5,glanz:[.4,.22,.14]})},
      kv(M,{h,w}){friKopf(M,h,1);M.s([[13,2.6,1.7],[15.8,6.8,1.9],[13.6,11,1.8],[15.8+w*.3,15.2,1.4],[14+w*.5,19,.5]],h,{rand:1,h:.56,glanz:[.35,.26,.13]})}},
    port:{h(M,q){aHinten(M,q,470,420);M.locks(friSpiegel([[[440,180],[520,280],[474,372],[540,470],[490,570],[532,650],96],[[432,250],[486,350],[440,440],[494,530],[446,640],88]]),q,{h:1,n:17,pr:M.PS})},
      v:friFrei((M,q)=>{aKappe(M,q,A_KAPPE);M.locks(friSpiegel([[[440,160],[492,250],[446,340],[502,436],[452,530],[488,630],60]]),q,{n:16,pr:t=>Math.min(1,.45+t*2)*Math.pow(1-t,.45)});M.locks(FRI_WEICH,q,{n:14,pr:M.PK});M.glanz(q,{y:226});M.ink(A_UM,4)})}},
  // oben zwei feine Zöpfe nach hinten, unten offen, mit Blüten
  halbzopf:{ohneSchmuck:1,karte:{l:17,glatt:1},
    karteMehr(M,o,art,h){const c=friTon(o);if(art==='rücken'){for(const d of[-1,1])friZopf(M,h,[[7.5+d*3.8,4],[7.5+d*2.4,5.6],[7.5+d,7]],1.2,.6);friZopf(M,h,[[7.5,8.4],[7.5,10.4],[7.5,12.4]],1.3,.62);friBluete(M,7,7,c)}
      else if(art==='seite'){friZopf(M,h,[[5.6,2.6],[7.4,3],[9.2,3.8],[11,5]],1.2,.62);friBluete(M,11,5,c)}else{for(const d of[-1,1])friZopf(M,h,[[7.5+d*1.4,1.4],[7.5+d*3,2.8],[7.5+d*4,4.8]],1.1,d<0?.66:.56);M.p(11,5,c,2,2);M.p(3,5,c,1,2)}},
    kampf:{kh(M,c){NF_HAAR.offen.kh(M,c)},
      kv(M,{h,w,o}){friKopf(M,h,1);M.s([[13.4,4.6,1.6],[15.2,8.6,1.6],[14.6+w*.3,12.6,1.2],[14.2+w*.4,16.4,.5]],h,{rand:1,h:.5});friZopf(M,h,[[6.6,1.8],[8.6,1.4],[10.6,1.8],[12.6,2.6],[14.6,3.6]],1.6,.6);friBluete(M,16,4,friTon(o));friBluete(M,14,1,friTon(o))}},
    port:{h(M,q){aLang(M,q,600,.8)},
      v:friFrei((M,q,F)=>{aKappe(M,q,A_KAPPE);M.locks(friSpiegel([[[240,200],[206,310],[214,420],[188,560],48]]),q,{n:14});M.locks(FRI_WEICH,q,{n:13,pr:M.PK});M.glanz(q,{y:226});M.ink(A_UM,4);
        for(const s of[-1,1]){const p=friP(s);M.zopf([p(18,92),p(66,116),p(104,166),p(124,232),p(128,286)],40,q,7)}
        const c=friTon(F);for(const s of[-1,1]){const p=friP(s);aBlume(M,...p(128,288),15,c);aBlume(M,...p(112,176),11,c)}})}},
  // tiefer Knoten im Nacken, Blüten und zwei Löckchen am Gesicht
  hochgesteckt:{ohneSchmuck:1,karte:{l:6,glatt:1},
    karteMehr(M,o,art,h){const c=friTon(o);if(art==='seite'){M.k(12.4,8,2.3,2.1,h,{rand:1,h:.58});M.p(12,6,c,2,1);M.p(13,5,'#ffe9a0');M.s([[6.8,5,.6],[6.4,8.6,.5]],h,{h:.6})}
      else if(art==='rücken'){M.k(7.5,8.4,2.9,2.3,h,{rand:1,h:.6});friBluete(M,5,7,c);friBluete(M,8,6,c)}else{M.k(12,8.6,1.7,1.7,h,{rand:1,h:.52});M.p(11,6,c,2,2);for(const x of[3.4,11.4])M.s([[x,5,.6],[x,9.4,.5]],h,{h:.58})}},
    kampf:{kh(M,{h}){M.k(18.2,9.4,3.6,3.3,h,{rand:1,h:.5});M.s([[16,9.6,.8],[18.2,11.4,.9],[20.4,9.4,.6]],h,{rand:1,h:.64})},
      kv(M,{h,o}){const c=friTon(o);M.k(13.2,4,5.2,5.2,h,{h:.44});for(const[a,b,mx,my]of[[8.4,.8,13,-1],[8.6,2.6,13.4,1.2],[11.6,4.6,15,4.2]])M.s([[a,b,1.2],[mx,my,1.8],[17.8,6,1]],h,{rand:2,h:.55,glanz:[.4,.24,.18]});M.s([[9.4,.2,1.3],[6.8,1.6,1.1],[5.6,4,.5]],h,{rand:1,h:.62});
        M.s([[12.6,5.6,.8],[13.4,8.6,.7],[12.4,11,.6],[13.2,13,.5]],h,{rand:1,h:.58});friBluete(M,17,6,c);friBluete(M,19,7,c);M.p(15,5,'#ffe9a0')}},
    port:{h(M,q){aHinten(M,q,436,330);friSchnecke(M,452,392,58,q)},
      v:friFrei((M,q,F)=>{aKappe(M,q,A_KAPPE);M.locks([[[288,64],[404,74],[464,150],[466,300],64],[[284,64],[228,96],[202,166],[212,262],50],[[286,72],[242,118],[222,186],[218,244],42],[[292,72],[384,98],[444,184],[458,306],60],[[294,78],[362,122],[418,196],[446,278],54],[[292,82],[340,134],[388,190],[430,244],46]],q,{n:14,pr:M.PK});M.glanz(q,{y:226});M.ink(A_UM,4);
        friRingel(M,[[214,262],[206,320],[214,384]],24,q,5);friRingel(M,[[450,270],[446,322]],20,q,4);
        const c=friTon(F);aBlume(M,474,336,20,c);aBlume(M,440,352,15,c);aBlume(M,496,366,14,c);friPerle(M,460,312,5);friPerle(M,512,392,5)})}},
  // dicker Zopf nach vorn, Blüten eingeflochten
  bluetenzopf:{ohneSchmuck:1,karte:{l:9,glatt:1},
    karteMehr(M,o,art,h){const w=lfWehen(o),c=friTon(o);if(art==='seite'){friZopf(M,h,[[10,7.6],[9.2,9.6],[8.8,11.6],[8.6+w*.4,13.6],[8.6+w*.5,15.4]],1.9);M.p(8,9,c,2,2);M.p(9,13,c,2,1)}else if(art==='vorn'){friZopf(M,h,[[3.8,7.4],[3.6,9.4],[4,11.4],[4.4,13.4],[4.6+w*.4,15.2]],1.8,.6);M.p(3,9,c,2,1);M.p(4,13,c,2,1);M.p(3,5,c,2,2)}else{M.s([[11.4,6,1.4],[8,9,1.8],[3.6,9.8,1.2]],h,{rand:1,h:.54});M.p(4,8,c,2,2)}},
    kampf:{kh(M,{h}){M.k(15,6.4,4.2,5.8,h,{h:.4})},
      kv(M,{h,w,o}){const c=friTon(o);friKopf(M,h,1);M.s([[15.4,3,1.8],[16.6,7.6,1.6],[14.6,11,1.4]],h,{rand:1,h:.52});friZopf(M,h,[[14.4,10.4],[13.8,13],[13,15.6],[12.6,18.2],[12.6+w*.3,20.6],[12.8+w*.5,22.8]],2.4);friBluete(M,15,8,c);friBluete(M,13,14,c);friBluete(M,12,19,c);M.s([[13+w*.5,24.8,1.1],[13.4+w*.8,27,.5]],h)}},
    port:{h(M,q){aHinten(M,q,452,390);M.locks([[[228,240],[196,320],[212,400],[238,450],80],[[442,290],[458,350],[442,410],34]],q,{h:1,n:14,pr:M.PS})},
      v:friFrei((M,q,F)=>{aKappe(M,q,A_KAPPE);M.lock([[228,160],[196,250],[202,330],[222,392]],58,q,{n:14,pr:friB});M.lock([[438,170],[468,250],[464,330],[474,392]],34,q,{n:8});M.locks(FRI_WEICH,q,{n:13,pr:M.PK});M.glanz(q,{y:226});M.ink(A_UM,4);
        M.zopf([[216,366],[212,436],[236,504],[262,580]],90,q,6);const c=friTon(F);for(const[x,y,r]of[[222,372,17],[194,430,13],[240,470,15],[222,528,13],[268,556,14],[212,214,15]])aBlume(M,x,y,r,c)})}},
  // zwei Knoten an den Seiten, mit Bändern
  zweiknoten:{ohneSchmuck:1,karte:{l:8,pony:1},
    karteMehr(M,o,art,h){const c=friTon(o);if(art==='seite'){M.k(11,2.6,2.2,2.1,h,{rand:1,h:.6});M.p(11,5,c,1,3)}else for(const d of[-1,1]){M.k(7.5+d*4.4,2,2,1.9,h,{rand:1,h:d<0?.64:.52});M.p(7+(d>0?4:-3),4,c,1,3)}},
    kampf:{kh(M,{h,z,w,o}){const c=friTon(o);M.s([[14.6,4,3.4],[16.2+z*.3,8.4,2.4],[15.8+z*.6+w*.4,11.6,.8]],h,{h:.4});M.s([[17.6,3.6,.9],[19.2+z*.6,8,.8],[19+z+w*.6,12.4,.5]],heRamp(c),{rand:1,h:.6})},
      kv(M,{h,w,o}){friKopf(M,h);M.s([[13.4,5,1.2],[13.8,9,.9],[13.2+w*.2,12.4,.5]],h,{rand:1,h:.52});M.roh.k(16.6,.4,3.1,3,h,{rand:1,h:.56});M.roh.s([[14.8,.6,.7],[16.6,2.2,.8],[18.6,.4,.6]],h,{rand:1,h:.7});M.p(15,3,friTon(o),3,1)}},
    port:{h(M,q,F){aHinten(M,q,440,340);const c=friTon(F);for(const s of[-1,1]){const p=friP(s);for(const[e,f]of[[24,-10],[-2,14]])M.lock([p(116,150),p(148+e,220),p(138+e,290),p(152+e,350+f)],20,{v:[[0,c],[1,aMix(c,'#200820',.3)]],h:[[0,c],[1,c]],sh:aRgb('#200820',.2),lo:aRgb('#200820',.2),hi:aRgb('#ffffff',.3)},{n:3,pr:friB});friSchnecke(M,...p(108,112),46,q,s)}},
      v(M,q,F){aKappe(M,q,A_KAPPE);M.locks(friSpiegel([[[232,180],[204,260],[212,340],[200,416],34]]),q,{n:8});aScheitel(M,q,A_PONY);const c=friTon(F);for(const s of[-1,1]){const p=friP(s);friSchleife(M,...p(116,152),20,c)}}}},
  // hoher Schwanz aus Locken, mit Schleife
  lockenschwanz:{ohneSchmuck:1,karte:{l:7,pony:1},
    karteMehr(M,o,art,h){const w=lfWehen(o),c=friTon(o);if(art==='rücken'){for(const[x,y]of[[7.5,6],[6.2,8.4],[8.8,9.4],[6.6,11.4],[8.4,13.4],[7+w*.5,15.4]])M.k(x,y,1.9,1.6,h,{rand:1,h:.56});M.p(5,4,c,5,2);M.p(7,4,'#ffffff')}
      else{const x=art==='seite'?12.6:12.4;for(const[a,y]of[[0,4.6],[1,7],[-.4,9.2],[.8,11.4],[0+w*.6,13.4]])M.k(x+a,y,1.7,1.5,h,{rand:1,h:.55});M.p(x-1.6|0,2,c,2,2)}},
    kampf:{kh(M,{h,w,z}){for(const[x,y,r]of[[18,3.6,2.4],[20.4,6.6,2.6],[18.8,10,2.6],[21,13,2.4],[19,16.2,2.1],[20.6,19,1.5]]){const k=(y-3)/16;M.k(x+z*k*1.8+w*k,y-z*k*.6,r,r*.9,h,{rand:1,h:.5});M.s([[x-1+z*k*1.8+w*k,y,.5],[x+.6+z*k*1.8+w*k,y-1,.5]],h,{h:.68})}},
      kv(M,{h,w,o}){friKopf(M,h);M.s([[13.2,5,1.1],[13.8,8.4,.9],[12.8,11,.7],[13.4+w*.2,13,.5]],h,{rand:1,h:.54});friBogen(M,16.4,1.8,friTon(o))}},
    port:{h(M,q){aHinten(M,q,440,340);M.locks([[[424,120],[540,150],[566,280],[520,380],[556,500],96],[[430,150],[508,220],[512,340],[484,440],70]],q,{h:1,n:14,pr:M.PS});for(const[a,b,r]of[[500,150,30],[540,190,32],[508,226,30],[556,250,30],[522,286,32],[564,320,29],[528,350,31],[498,386,27],[548,398,29],[520,440,27],[548,474,22],[526,502,17]])aLocke(M,a,b,r,q)},
      v(M,q,F){aKappe(M,q,A_KAPPE);M.locks([[[232,180],[204,260],[214,330],[202,400],32],[[440,180],[462,260],[456,330],30]],q,{n:8});aScheitel(M,q,A_PONY);friSchleife(M,454,118,38,friTon(F))}}},
  // lang und weich, Perlen über der Stirn
  perlen:{ohneSchmuck:1,karte:{l:17,glatt:1},
    karteMehr(M,o,art,h){const c=friTon(o);if(art==='vorn'){for(const x of[4,6,8,10])M.p(x,3,'#fff6fa');M.p(7,4,c,1,2)}else if(art==='seite')for(const x of[5,7,9,11])M.p(x,3,'#fff6fa');else{for(const x of[4,6,8,10])M.p(x,4,'#fff6fa');for(const x of[4.4,7.5,10.6])M.s([[x,13,1.1],[x,17,.9]],h,{rand:1,h:.52})}},
    kampf:{kh(M,{h,w,z}){M.s([[14.2,3.6,4],[16.6+z*.3,10,3.9],[17+z*.9+w*.5,16,3.5],[16.6+z*1.6+w,21.6-z*.3,2.2],[14.8+z*1.9+w,24.4-z*.5,.6]],h,{h:.41,glanz:[.34,.24,.12]})},
      kv(M,{h,w,o}){friKopf(M,h,1);M.s([[13,2.6,1.7],[14.8,7.4,1.8],[14.4+w*.2,12.6,1.5],[13+w*.4,17,.6]],h,{rand:1,h:.54,glanz:[.35,.26,.13]});for(const[x,y]of[[7,2],[9,2],[11,2],[13,3],[15,4],[17,5]])M.p(x,y,'#fff6fa');M.p(6,3,friTon(o),1,2)}},
    port:{h(M,q){aLang(M,q,600,.4)},
      v:friFrei((M,q,F)=>{aKappe(M,q,A_KAPPE);M.locks(friSpiegel([[[236,170],[198,280],[212,400],[196,500],[222,600],56]]),q,{n:15,pr:t=>Math.min(1,.4+t*2)*Math.pow(1-t,.4)});M.locks(FRI_WEICH,q,{n:14,pr:M.PK});M.glanz(q,{y:226});M.ink(A_UM,4);
        const L=M.cr([[206,232],[250,190],[334,176],[418,190],[462,232]],8);M.ink(L.filter((_,i)=>i%4===0),2.4,'#d8a840');L.forEach(([a,b],i)=>{if(i%2===0)friPerle(M,a,b,6)});
        const c=friTon(F),T=[[334,188],[346,206],[334,228],[322,206]];M.ink([[334,176],[334,190]],3,'#d8a840');M.eck(T,M.lin(322,188,346,228,[[0,'#ffffff'],[.35,c],[1,aMix(c,'#200820',.45)]]));M.ink([...T,T[0]],2.6)})}},
  // gedrehte Locken bis zur Brust, breites Haarband
  ringel:{ohneSchmuck:1,karte:{l:9,pony:1},
    karteMehr(M,o,art,h){const c=friTon(o),R=(x,n,k)=>{for(let i=0;i<n;i++)M.k(x+(i&1?.4:-.2),7+i*1.9,1.3,1.1,h,{rand:1,h:k+(i&1?.06:-.04)})};if(art==='seite'){R(9.4,4,.58);R(11.8,5,.5);M.p(8,0,c,2,2);M.p(9,2,c,2,3)}else if(art==='vorn'){R(3.2,4,.6);R(11.8,4,.5);M.p(4,2,c,8,1);M.p(5,1,gbMix(c,'#ffffff',.5),4,1)}else{for(const x of[3.6,6.2,8.8,11.4])R(x,5,.54);M.p(4,3,c,8,1)}},
    kampf:{kh(M,{h,w,z}){M.s([[14.6,4,3.8],[16.6+z*.3,8.6,3]],h,{h:.4});for(const[x,n,v]of[[18.4,6,1],[15.6,6,.7]])for(let i=0;i<n;i++)M.k(x+(z*1.6+w)*v*i/n+(i&1?.5:-.3),8+i*2.2,2,1.6,h,{rand:1,h:i&1?.52:.42})},
      kv(M,{h,w,o}){const c=friTon(o);friKopf(M,h);for(let i=0;i<5;i++)M.k(13.6+(i&1?.5:-.3)+w*i*.06,6.4+i*2.3,1.7-i*.1,1.4,h,{rand:1,h:i&1?.6:.5});M.s([[10.8,-1.2,.9],[13,1.4,.9],[14.4,4.6,.8]],heRamp(c),{rand:1,h:.62});M.p(11,0,gbMix(c,'#ffffff',.5))}},
    port:{h(M,q){aHinten(M,q,452,380);for(const s of[-1,1]){const p=friP(s);friRingel(M,[p(150,270),p(166,370),p(160,500)],50,q,8);friRingel(M,[p(106,320),p(112,420),p(104,520)],44,q,7)}},
      v(M,q,F){aKappe(M,q,A_KAPPE);aScheitel(M,q,A_PONY);for(const s of[-1,1]){const p=friP(s);friRingel(M,[p(124,270),p(134,350),p(130,462)],42,q,7)}const c=friTon(F);friReif(M,c);friSchleife(M,238,142,24,c)}}},

  /* ===== Für die Männer ===== */
  // locker nach hinten genommen und tief gebunden, der Zopf liegt auf der Schulter
  nacken:{karte:{l:8,glatt:1},
    karteMehr(M,o,art,h){const w=lfWehen(o),c=friTon(o);if(art==='seite'){M.s([[11.4,8,1.1],[12.8+w*.5,11,1.2],[12.4+w,15,.5]],h,{rand:1,h:.55,glanz:[.4,.22,.15]});M.p(11,8,c,2,1)}else if(art==='rücken'){M.s([[7.5,9,1.2],[7.6+w*.5,12.6,1.3],[7.4+w,16.6,.5]],h,{rand:1,h:.58,glanz:[.4,.22,.15]});M.p(6,9,c,3,1)}else{M.s([[11.4,8,.9],[11.8,11,1],[11.2,14,.5]],h,{rand:1,h:.52});M.p(11,9,c,2,1)}},
    kampf:{kh(M,{h,w,z,o}){M.s([[16.4,8,1.6],[18.4+z*.4,12,1.9],[18+z*1+w*.6,16.4,1.4],[18.8+z*1.5+w,20-z*.3,.5]],h,{rand:1,h:.48,glanz:[.4,.24,.14]});M.p(16,9,friTon(o),2,2)},
      kv(M,{h}){M.k(13.2,4,5.1,5.2,h,{h:.44});for(const[a,b,mx,my]of[[8.6,.8,13,-.9],[8.4,2.4,13.6,1.2],[11.4,4.6,15,4]])M.s([[a,b,1.2],[mx,my,1.8],[17.4,7.4,.9]],h,{rand:2,h:.55,glanz:[.4,.26,.18]});M.s([[9.6,.2,1.2],[6.8,1.8,1.1],[5.8,5,.5]],h,{rand:1,h:.62})}},
    port:{h(M,q,F){aHinten(M,q,440,360);M.locks([[[436,330],[486,400],[492,480],[462,590],70],[[430,340],[462,420],[460,500],[438,580],48]],q,{h:1,n:14,pr:M.PS});const c=friTon(F),B=[[440,352],[470,362],[486,392],[462,404],[436,380]];M.form(B,c);M.ink([...B,B[0]],3);M.ink([[446,366],[470,384]],2,'#ffffff',.5)},
      v:friFrei((M,q)=>{aKappe(M,q,A_KAPPE);M.locks([[[310,62],[404,74],[462,150],[458,330],62],[[306,62],[240,92],[204,170],[214,312],56],[[310,70],[256,112],[224,190],[222,280],50],[[314,70],[392,104],[440,186],[450,316],58],[[314,78],[368,126],[416,196],[444,280],50],[[308,78],[280,130],[244,184],[228,236],40]],q,{n:14,pr:M.PK});M.locks([[[300,72],[262,130],[238,200],[246,282],22]],q,{n:5});M.glanz(q,{y:226});M.ink(A_UM,4)})}},
  // Wellen bis zur Schulter, Scheitel an der Seite
  wellig:{karte:{l:12},
    karteMehr(M,o,art,h){for(const[x,d]of art==='seite'?[[10.4,1]]:[[3.8,-1],[11.2,1]])M.s([[x,4,1.1],[x+d*1.2,7,1.3],[x+d*.1,10,1.2],[x+d*1.2,12.6,.5]],h,{rand:1,h:d<0?.62:.52,glanz:[.4,.24,.15]})},
    kampf:{kh(M,{h,w,z}){M.s([[14.4,4,3.9],[17.4+z*.3,8.6,3],[15.6+z*.6+w*.3,12.6,2.4],[18+z+w*.6,15.8,.6]],h,{h:.41,glanz:[.4,.22,.14]})},
      kv(M,{h,w}){friKopf(M,h,1);M.s([[13,2.4,1.6],[15.4,6,1.7],[13.8,9.6,1.4],[15.2+w*.2,13,.5]],h,{rand:1,h:.56,glanz:[.35,.26,.14]})}},
    port:{h(M,q){aHinten(M,q,456,400);M.locks(friSpiegel([[[440,210],[490,290],[456,370],[500,460],72],[[432,280],[468,360],[442,430],[470,490],58]]),q,{h:1,n:13,pr:M.PS})},
      v:friFrei((M,q)=>{aKappe(M,q,A_KAPPE);M.locks([[[440,170],[480,250],[446,326],[484,420],44],[[230,170],[190,250],[222,326],[186,420],44]],q,{n:12});M.locks([[[298,62],[406,72],[462,146],[448,226],[474,310],64],[[294,62],[232,94],[200,166],[216,236],[194,310],56],[[298,70],[388,98],[438,176],[436,250],[456,300],56],[[296,72],[248,120],[222,186],[226,250],48],[[300,78],[362,122],[410,184],[426,244],48]],q,{n:14,pr:M.PK});M.glanz(q,{y:226});M.ink(A_UM,4)})}},
  // Seiten geschoren, oben ein Flechtzopf, der nach hinten läuft
  krieger:{karte:{l:5,glatt:1},
    karteMehr(M,o,art,h){const d=friFell(o),w=lfWehen(o),c=friTon(o);
      if(art==='seite'){M.v([[6.6,4.4],[12,4.4],[12,9],[9,9]],d,{h:.46});friZopf(M,h,[[5.4,2.6],[7.2,1.8],[9,1.6],[10.8,2.4],[12.2,4.2],[12.8,6.4],[13+w,8.6]],1.5,.58);M.p(12+w,10,c,2,1)}
      else if(art==='rücken'){M.v([[3.4,3],[11.8,3],[11.4,9.4],[4,9.4]],d,{h:.46});friZopf(M,h,[[7.5,1.4],[7.5,3.4],[7.5,5.4],[7.5,7.4],[7.5+w*.5,9.4],[7.5+w,11.2]],2,.58);M.p(6+w,12.6,c,3,1)}
      else{for(const x of[3,11])M.p(x,3,d[3],1,6);friZopf(M,h,[[7.5,3.8],[7.5,2.2],[7.5,.8]],2.1,.6)}},
    kampf:{kh(M,{h,w,z,o}){friZopf(M,h,[[17.8,5.4],[18.8+z*.4,8],[19+z*.8+w*.3,10.6],[18.8+z*1.2+w*.6,13.2]],2.2);friBand(M,18.8+z*1.5+w*.8,15,friTon(o));M.s([[19+z*1.6+w,17,1],[19.4+z*1.8+w,19,.5]],h)},
      kv(M,{h,o}){const d=friFell(o);M.k(13.6,5.2,4.6,5,d,{h:.47,tx:(x,y)=>(x+y)&1?-.09:.03});M.s([[13,7,.9],[13,10,.5]],d,{h:.44});friZopf(M,h,[[7,2],[9,.8],[11.2,.2],[13.4,.2],[15.6,1.2],[17.2,3.2]],2.1,.58)}},
    port:{h(M,q,F){M.form([[222,300],[206,220],[232,120],[334,60],[436,120],[462,220],[436,300]],q.tief);M.zopf([[446,260],[486,340],[486,430],[462,510]],62,q,6);const c=friTon(F),B=[[440,506],[466,514],[490,508],[488,528],[464,534],[442,526]];M.lock([[464,520],[466,552],[450,590]],42,q,{n:7});M.form(B,c);M.ink([...B,B[0]],2.6)},
      v(M,q){for(const P of FRI_SEITEN)friRasiert(M,q,P);M.form([[240,206],[232,150],[268,88],[334,58],[400,88],[436,150],[430,206],[392,186],[334,180],[276,186]],q.tief);friRasiert(M,q,[[242,204],[234,150],[268,90],[300,74],[290,130],[286,184]]);friRasiert(M,q,[[428,204],[434,150],[400,90],[368,74],[378,130],[384,184]]);
        M.zopf([[334,196],[334,160],[334,120],[334,84],[334,56]],104,q,5);M.ink([[232,206],[230,146],[266,88],[334,55],[402,88],[438,146],[436,206]],4)}}},
  // halblang, vom Wind zur Seite geweht
  windig:{karte:{l:8},
    karteMehr(M,o,art,h){if(art==='rücken')for(const x of[4,7.5,11])M.s([[x,7,1],[x+1.4,10.4,.5]],h,{rand:1,h:.54});else if(art==='seite')for(const[y,b]of[[4,6],[7,9.4]])M.s([[10.4,y,1.2],[13.6,b,.5]],h,{rand:1,h:.54});else{M.s([[5,2,1],[9,2.4,1.4],[12.6,5.4,.6]],h,{rand:1,h:.62});M.s([[11,6,1],[13,9,.5]],h,{rand:1,h:.5})}},
    kampf:{kh(M,{h,w,z}){for(const[y,x,b]of[[4,20.4,6.4],[7,20,10],[9.4,18.6,13]])M.s([[14.6,y,2.6],[17.6+z*.3,y+1.2,1.9],[x+z*.6+w*.5,b,.5]],h,{rand:1,h:.44,glanz:[.4,.22,.14]})},
      kv(M,{h,w}){M.k(13.2,3.9,5.2,5.1,h,{h:.45});M.s([[6.4,2.6,.8],[9.6,-.2,1.6],[14.4,.2,2],[19+w*.3,3.4,.6]],h,{rand:1,h:.6,glanz:[.4,.32,.18]});M.s([[7.4,3.6,.7],[11,1.8,1.5],[15.6,3.6,1.7],[19+w*.3,7,.5]],h,{rand:1,h:.55,glanz:[.4,.24,.16]});M.s([[11.6,5,1],[14.6,6.4,1.4],[17.4+w*.3,10,.5]],h,{rand:1,h:.5});M.s([[8.4,.8,1],[6,2.4,.9],[5.2,5,.5]],h,{rand:1,h:.62})}},
    port:{h(M,q){aHinten(M,q,440,350);M.locks([[[430,230],[494,300],[524,390],56],[[430,280],[476,350],[492,436],48],[[240,290],[228,350],[252,410],40]],q,{h:1,n:11,pr:M.PS})},
      v(M,q){aKappe(M,q,A_KAPPE);M.locks([[[440,150],[490,220],[528,304],50],[[436,200],[480,270],[504,352],44],[[232,190],[206,250],[222,330],36]],q,{n:10});
        M.locks([[[250,92],[220,150],[204,210],[216,286],46],[[262,74],[370,56],[462,130],[506,232],64],[[250,86],[350,80],[440,154],[478,270],62],[[246,96],[318,104],[398,176],[440,284],56],[[244,104],[292,130],[350,196],[392,270],50],[[242,112],[268,152],[302,206],[336,262],42],[[240,118],[246,168],[258,214],[280,262],34]],q,{n:13,pr:M.PK});M.glanz(q,{y:226});M.ink(A_UM.slice(0,7),4)}}},
  // halblanges Haar mit einem Stirnband
  stirnband:{karte:{l:9},
    karteMehr(M,o,art,h){const c=friTon(o),w=lfWehen(o);if(art==='vorn'){M.p(4,4,c,8,1);M.p(5,4,gbMix(c,'#ffffff',.45),2,1)}else if(art==='seite'){M.p(5,4,c,7,1);M.s([[12,4.4,.6],[14.4+w,7,.5]],heRamp(c),{h:.55})}else{M.p(3,4,c,9,1);M.s([[7.4,5,.8],[6+w,9,.5]],heRamp(c),{h:.6});M.s([[8,5,.8],[9.4+w,8.4,.5]],heRamp(c),{h:.5})}},
    kampf:{kh(M,{h,w,z,o}){const b=heRamp(friTon(o));M.s([[14.6,5,3.4],[17+z*.3,9,2.4],[17.6+z*.6+w*.4,12.4,.6]],h,{h:.41,glanz:[.4,.22,.14]});M.s([[17.4,3.4,1],[20.4+z*.6,6.4,.9],[21+z*1.2+w*.8,10.6,.5]],b,{rand:1,h:.6});M.s([[17.4,3.6,.9],[19+z*.6,8,.8],[18.8+z*1.2+w*.8,13,.5]],b,{rand:1,h:.5})},
      kv(M,{h,w,o}){const c=friTon(o);M.k(13.1,4,5.2,5.2,h,{h:.45});M.s([[11,-.8,1.4],[15,0,1.9],[17.6,4,1.4]],h,{rand:1,h:.58,glanz:[.38,.3,.18]});M.s([[11,-.6,1.4],[7.6,.6,1.4],[6,2.4,.8]],h,{rand:1,h:.62});M.s([[13.4,4.6,1.4],[14.6,8,1.2],[13.8+w*.2,11.4,.5]],h,{rand:1,h:.52});
        M.ln(6,3,17,3,c);M.ln(6,2,17,2,gbMix(c,'#ffffff',.3));for(const x of[8,10.4])M.s([[x+1,3.4,.8],[x-.6,5.6,.5]],h,{h:.6})}},
    port:{h(M,q,F){aHinten(M,q,444,370);const c=friTon(F),b={v:[[0,c],[1,aMix(c,'#200820',.35)]],h:[[0,c],[1,c]],sh:aRgb('#200820',.25),lo:aRgb('#200820',.25),hi:aRgb('#ffffff',.3)};M.locks([[[450,190],[520,240],[536,330],24],[[450,196],[494,280],[486,380],24]],b,{n:3,pr:friB});M.locks(friSpiegel([[[234,250],[204,320],[206,390],[186,436],54],[[248,300],[230,370],[244,424],42]]),q,{h:1,n:11,pr:M.PS})},
      v(M,q,F){aKappe(M,q,A_KAPPE);M.locks(friSpiegel([[[232,170],[200,250],[210,320],[194,386],42]]),q,{n:10});M.locks([[[334,60],[258,84],[214,150],[206,214],58],[[338,60],[412,84],[454,150],[462,214],58],[[334,68],[290,100],[250,150],[240,200],52],[[340,68],[380,100],[418,150],[428,200],52],[[336,72],[322,110],[306,150],[300,196],46],[[340,72],[350,110],[362,150],[370,196],46]],q,{n:12,pr:M.PK});
        M.locks([[[262,190],[246,236],[258,286],34],[[310,186],[300,236],[318,280],30],[[372,186],[388,232],[374,284],32],[[416,190],[432,240],[424,292],32]],q,{n:7});const c=friTon(F);
        const O=[[198,216],[256,176],[334,164],[412,176],[468,216]],U=[[466,240],[410,200],[334,188],[258,200],[200,240]];M.path([...M.cr(O),...M.cr(U)],1);M.x.fillStyle=M.lin(200,170,460,240,[[0,aMix(c,'#ffffff',.3)],[.5,c],[1,aMix(c,'#200820',.35)]]);M.x.fill();M.ink(O,3.2);M.ink(U,3.2);M.ink([[250,190],[334,174],[400,184]],2.4,'#ffffff',.45);M.ink(A_UM,4)}}}
});

/* ---------- Welche fünf dazukommen ---------- */
const FRI_NAME={wallend:['Wallende Wellen','Flowing Waves'],halbzopf:['Halb geflochten','Half-Up Braids'],hochgesteckt:['Hochgesteckt mit Blüten','Updo with Blossoms'],bluetenzopf:['Blütenzopf','Blossom Braid'],zweiknoten:['Zwei Knoten mit Schleifen','Twin Buns with Bows'],
  lockenschwanz:['Lockenschwanz mit Schleife','Curly Ponytail with a Bow'],perlen:['Offen mit Perlenkette','Loose with Pearls'],ringel:['Korkenzieherlocken','Ringlets'],
  nacken:['Nackenzopf','Low Ponytail'],wellig:['Schulterlange Wellen','Shoulder-Length Waves'],krieger:['Kriegerzopf','Warrior’s Braid'],windig:['Vom Wind zerzaust','Windswept'],stirnband:['Mit Stirnband','With a Headband'],
  zurueck:['Zurückgekämmt','Combed Back'],lang:['Offen','Worn Loose']};
const FRI_NEU={
  kaela:['wallend','halbzopf','hochgesteckt','lockenschwanz','perlen'],
  lyra:['halbzopf','hochgesteckt','lockenschwanz','perlen','ringel'],
  ivette:['wallend','halbzopf','hochgesteckt','zweiknoten','ringel'],
  morla:['halbzopf','hochgesteckt','lockenschwanz','perlen','ringel'],
  sigrun:['wallend','halbzopf','hochgesteckt','bluetenzopf','perlen'],
  serana:['wallend','hochgesteckt','bluetenzopf','zweiknoten','perlen'],
  hasel:['wallend','halbzopf','bluetenzopf','zweiknoten','lockenschwanz'],
  kael:['nacken','wellig','krieger','stirnband','lang'],brann:['nacken','wellig','krieger','windig','stirnband'],cassian:['nacken','wellig','krieger','windig','stirnband'],
  tarek:['wellig','krieger','windig','stirnband','zurueck'],levin:['nacken','wellig','krieger','windig','stirnband']
};
for(const k in FRI_NEU)for(const a of FRI_NEU[k]){const[de,en]=FRI_NAME[a];FRI_WAHL[k].push([a,de,en]);I18N_D[de]=en}
