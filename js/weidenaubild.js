// Sunseal · Lindenanger bei Weidenau: Karte, Requisiten, Figuren, Kampfhintergrund, Musik und das Bild der Ungenannten
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach zurufe.js, vor weidenau.js).
// Hier steht nur, was man sieht und hört. Die Geschichte dazu („Die Namen von Weidenau“) steht in js/weidenau.js.

/* ---------- Karte ---------- */
MAPS.lindenanger={name:'Lindenanger',bg:'lindenanger',lv:15,rows:[
  'TTTTTTTTTTT,TTTTTTTTTT',
  'T..........,.....RRRRT',
  'T..F.......,.....HHHHT',
  'T..........,.....HDHHT',
  'T..........,,,,,,,,..T',
  'T...................FT',
  'T....................T',
  'T....................T',
  'T....................T',
  'T....................T',
  'T....................T',
  'T....................T',
  'T....................T',
  'T.F..................T',
  'T.................F..T',
  'TTTTTTTTTTTTTTTTTTTTTT'],
  exits:[{x:11,y:0,to:'dorf',tx:13,ty:16}]};
OUTDOOR.add('lindenanger');KG_KARTE.lindenanger='lindenanger';WMN.lindenanger='Lindenanger';
SOLL_LV.lindenanger=15;LI_ORT.lindenanger=LI_WARM;LI_KAMPF.lindenanger=LK_TAG;WE_ORT.lindenanger={w:WE_TAL};GB_STIL.lindenanger=GB_STIL.dorf;

// Der Weg vom Dorf zum Anger ist erst da, wenn Kael auf dem Weg nach Aurenhall ist. Je Kartenbild gibt es genau eine Fassung, die Zeichner merken sich daran ihr Bild.
{const alt=Object.getOwnPropertyDescriptor(MAPS.dorf,'rows').get,neu=new Map(),da=()=>!!(S&&S.flags&&S.flags.route),um=(s,x,c)=>s.slice(0,x)+c+s.slice(x+1);
 Object.defineProperty(MAPS.dorf,'rows',{configurable:true,enumerable:true,get(){const r=alt.call(this);if(!da())return r;
  if(!neu.has(r))neu.set(r,r.map((z,y)=>y>=9?um(z,13,','):z));return neu.get(r)}});
 const E0=MAPS.dorf.exits,E1=[...E0,{x:13,y:17,to:'lindenanger',tx:11,ty:1,deny:()=>k6AngerZu()}];
 Object.defineProperty(MAPS.dorf,'exits',{configurable:true,enumerable:true,get(){return da()?E1:E0}})}

/* ---------- Requisiten ---------- */
// Die große Linde wird einmal gemalt und dann nur noch abgelegt
const K6_LINDE=(()=>{let c=null;return()=>{if(c)return c;c=document.createElement('canvas');c.width=112;c.height=112;const t=c.getContext('2d'),R=(x,y,w,h,f)=>{t.fillStyle=f;t.fillRect(Math.round(x),Math.round(y),w,h)};
  const F=['#16301c','#23492a','#326336','#4a8240','#6ea34c','#9cc060'];
  // Stamm mit Wurzeln
  for(let y=58;y<108;y++){const u=(y-58)/50,b=8+u*u*7,m=56+Math.sin(y*.09)*1.5;R(m-b-1,y,b*2+2,1,'#1a1010');for(let x=-b;x<b;x++){const k=(x+b)/(2*b),n=lsRausch(m+x,y*.4,3,911);R(m+x,y,1,1,k<.2?'#8c6646':n>.62?'#38241a':k>.72?'#4a3022':'#6e4c34')}}
  for(const[a,b,w]of[[36,106,9],[66,107,11],[50,109,8]]){R(a,b,w,3,'#1a1010');R(a+1,b,w-2,2,'#6e4c34')}
  // Krone aus vielen Ballen, hinten dunkel, oben hell
  const P=[];for(let i=0;i<46;i++){const a=i*2.39996,d=Math.sqrt((i+.5)/46);P.push([56+Math.cos(a)*d*42,38+Math.sin(a)*d*27,9+lsRnd(i,1,912)*6])}
  P.sort((a,b)=>a[1]-b[1]);for(const[x,y,r]of P){t.fillStyle='#0e2014';t.beginPath();t.arc(x,y,r+1.5,0,7);t.fill()}
  for(const[x,y,r]of P)for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++){const d=(i*i+j*j)/(r*r);if(d>1)continue;const h=.78-(y+j)/92-(i/r)*.12-(j/r)*.24+(lsRnd(x+i,y+j,913)-.5)*.34;R(x+i,y+j,1,1,F[Math.max(0,Math.min(5,Math.floor(h*6)))])}
  // Lindenblüten
  for(let i=0;i<70;i++){const[x,y,r]=P[i%46],a=lsRnd(i,2,914)*6.3,d=lsRnd(i,3,914)*r*.8;R(x+Math.cos(a)*d,y+Math.sin(a)*d,1,1,i%3?'#f0e08a':'#fff6c8')}
  return c}})();
const k6Blume=(R,x,y,i)=>{const c=['#f4f0ff','#ffe070','#f08aa8'][i%3];R(x,y+2,1,3,'#4a7a34');R(x-1,y,3,2,c);R(x,y,1,1,'#fff6c8')};
Object.assign(ORT_BILD,{
  k6linde(R,x,y){R(x-14,y+13,46,5,'rgba(16,24,16,.35)');g.drawImage(K6_LINDE(),x+8-56,y+16-109)},
  // Grab mit Namen: heller Feldstein, geritzte Zeilen, Blumen
  k6stein(R,x,y,e){const n=e.nr||0;R(x+1,y+13,14,3,'#4a3626');R(x+2,y+12,12,2,'#6a5038');R(x+3,y-1+n%2,10,14-n%2,'#1a1020');R(x+4,y+n%2,8,12-n%2,'#a8a498');R(x+4,y+n%2,2,12-n%2,'#c8c4b8');R(x+11,y+2,1,10,'#7c786e');
    if(e.leer)return;R(x+6,y+4,4,1,'#4a463e');R(x+6,y+6,5,1,'#4a463e');if(n%3)R(x+6,y+8,3,1,'#4a463e');k6Blume(R,x+3,y+10,n);k6Blume(R,x+12,y+11,n+1)},
  k6grube(R,x,y){R(x-2,y+3,20,12,'#1a1020');R(x-1,y+4,18,10,'#2c1e16');R(x,y+5,16,3,'#120c0c');for(const[a,b,w]of[[15,-1,5],[13,1,9],[11,3,13]]){R(x+a-1,y+b-1,w+2,4,'#1a1020');R(x+a,y+b,w,3,'#7a5a3e');R(x+a,y+b,w-2,1,'#a07c58')}
    const p=.5+.5*Math.sin(now/400);g.save();g.globalAlpha=p;R(x+8,y-5,1,5,'#ffffff');R(x+6,y-3,5,1,'#ffffff');g.restore()},
  // Bertrams Zaun, 3 Felder breit: Knöpfe, Schuh, Schere und am Ende die Schnalle
  k6zaun(R,x,y){for(const a of[1,22,43]){R(x+a,y,4,15,'#1a1020');R(x+a+1,y+1,2,13,'#8a6440')}for(const b of[4,10]){R(x,y+b,48,3,'#1a1020');R(x,y+b,48,2,'#a07848')}
    for(const[a,c]of[[8,'#e0dcd0'],[11,'#c8a040'],[14,'#8a9ab0']])R(x+a,y+2,2,2,c);R(x+27,y,7,4,'#1a1020');R(x+28,y+1,5,2,'#8a5236');R(x+17,y+1,4,1,'#c0c4d0');const p=Math.sin(now/300)>.6;R(x+37,y+4,5,5,'#1a1020');R(x+38,y+5,3,3,p?'#fff0a0':'#d8a838')},
  // Hier starb Jorin: ein Fleck, auf dem Blumen wachsen
  k6jorin(R,x,y){R(x+1,y+10,14,4,'rgba(40,24,20,.3)');for(const[a,b,i]of[[3,7,0],[8,5,1],[12,8,0],[6,10,2]])k6Blume(R,x+a,y+b,i)},
  k6speer(R,x,y){g.save();g.translate(x+8,y+10);g.rotate(-.5);R(-15,-1,28,3,'#1a1020');R(-14,0,26,1,'#9a7044');R(11,-3,8,6,'#1a1020');R(12,-2,6,4,'#c8ccd8');R(12,-2,6,1,'#ffffff');g.restore()},
  // Eingelassene Hacken und Schaufeln neben dem Haus
  k6schaufeln(R,x,y){for(const[a,c]of[[2,'#a8acb8'],[7,'#8a8e9c'],[12,'#a8acb8']]){R(x+a,y-6,3,20,'#1a1020');R(x+a+1,y-5,1,14,'#9a7044');R(x+a-1,y+8,5,7,'#1a1020');R(x+a,y+9,3,5,c)}}
});

/* ---------- Kampfhintergrund ---------- */
KG_AMB.lindenanger={n:16,col:['#fff6c8','#f0e08a'],vy:[3,8],vx:[-4,4],sz:[1,1]};
KG_BILD.lindenanger=K=>{
  kgHimmel(K,['#4a80d0','#6496dc','#82b0e6','#a4c8ec','#c6dcf0','#e4ecdc']);kgTagwolken(K,5,12,34,3,921);
  K.huegel(K.welle(70,9,58,922),86,K.nacht?['#1a2a3a','#22364a','#2a4254','#365264']:['#5a8c78','#699c80','#7cae88','#94c294'],923,18);
  const laub=K.nacht?['#0a1a1c','#12282a','#1a3834','#264c40','#36604a']:KGF.laub;
  for(let i=0;i<34;i++){const x=i*9.8+lsRnd(i,1,924)*5,r=5+lsRnd(i,2,924)*5;K.krone(x,84-r*.5,r,r,laub,925+i)}
  K.boden(84,'gras',{s:9});
  // Die Linde steht hinter allem, größer als jedes Haus
  K.stamm(160,34,96,20,KGF.rinde,926);K.krone(160,22,62,30,laub,927);K.krone(112,34,30,18,laub,928);K.krone(208,34,30,18,laub,929);K.krone(160,4,46,18,laub,930);
  K.fleck(165,140,116,18,kgWeg('#5a4630','#6e5a3e','#7e6a4a'),'#3e4a2a',931);
  // Reihen heller Steine
  const F=['#2a2620','#6a665c','#8a867a','#a8a498','#c8c4b8'];for(const[x,y,a,b]of[[40,100,5,10],[66,97,4,9],[92,99,5,9],[228,99,5,9],[254,97,4,9],[280,100,5,10],[16,120,8,15],[302,120,8,15],[30,160,9,17],[294,162,9,17]]){K.stein(x,y,a,b,F,x);K.blume(x-a-2,y+2,x%3?'#f4d84c':'#ffffff');K.blume(x+a+2,y+3,'#f08aa8')}
  kgWiese(K,90,932,['#ffffff','#f4d84c','#f08aa8'])};
BBG.lindenanger=BBG.lindenanger||BBG.kerker;

/* ---------- Musik ---------- */
/* lindenanger  ruhig, ein Lied für viele Namen
   ungenannt    dieselbe Melodie, tief und schwer, darunter Trommeln */
{const alt=mkTracks;mkTracks=function(){
  const TR_=alt(),c=chs('Dm:6 Bb:6 F:6 C:6 Dm:6 Gm:6 A:6 Dm:6'),lied='D4:2 F4:1 A4:3 Bb4:2 A4:1 F4:3 A4:2 C5:1 F5:3 E5:2 D5:1 C5:3 D5:2 A4:1 F4:3 G4:2 Bb4:1 D5:3 C#5:2 A4:1 E4:3 D4:5 .:1';
  TR_.lindenanger={bpm:84,loop:1,v:[V('lead',{w:'triangle',vol:.12,fx:1,vib:1},sq(lied)),V('pad',{vol:.018,cut:700,fx:1,slow:1},padV(c)),V('bass',{w:'triangle',vol:.14},bassV(c,'0:3 7:3')),V('arp',{w:'sine',vol:.035,fx:1},arpV(c,'0 1 2 3 2 1',5))]};
  TR_.ungenannt={bpm:138,loop:1,v:[V('brass',{vol:.036,cut:1200},sq(lied,-12)),V('lead',{w:'sawtooth',vol:.022,fx:1,cut:1700,vib:1},sq(lied)),V('pad',{vol:.02,cut:900,fx:1},padV(c)),V('bass',{w:'sawtooth',vol:.065,cut:500},bassV(c,'0 0 7 0 12 7')),V('arp',{w:'triangle',vol:.04,fx:1},arpV(c,'0 2 1 3 2 1',5)),V('drum',{vol:.85},drV('C.hS.hK.hSkk'+'K.hS.hK.hSkk'.repeat(3)))]};
  return TR_}}
{const alt=bossMus;bossMus=function(ids){return ids.includes('ungenannt')?'ungenannt':ids.includes('rittertobi')?'orden':alt(ids)}}

/* ---------- Figuren ---------- */
Object.assign(LK,{
  tobi:{hair:'#a8683a',hs:'short',skin:'#f4ceb0',a:{t:'kette',c:'#9aa0b0',trim:'#2b49b8',tab:'#2b49b8'},w:{t:'speer',c:'#c0c4d0'},legs:'#4a4e64'},
  rittertobi:{hair:'#a8683a',hs:'short',skin:'#f4ceb0',a:{t:'platte',c:'#d8dce8',tab:'#2b49b8',trim:'#e0a92c'},w:{t:'speer',c:'#e8ecf4'},cape:'#2b49b8',legs:'#5a5e78'},
  ungenannt:{mon:'ungenannt',dog:1,body:'#2a2244',dark:'#0a0714'}
});
Object.assign(NF,{tobi:{f:'locken',auge:'rund',iris:'#6a8a4a',freck:1},rittertobi:{f:'locken',auge:'rund',iris:'#6a8a4a',freck:1}});
for(const k of['tobi','rittertobi'])nfAnmelden(k);
Object.assign(PORT,{'Knappe Tobi':'tobi','Ritter Tobi':'rittertobi','Viele Stimmen':'ungenannt'});

// Die Ungenannten: ein Hügel aus Schatten, die einander festhalten. Kein Gesicht hat einen Mund.
GB_BILD.ungenannt=function(o,L,pose,fr,sw){
  const M=gbMal(1.06),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#3c3264','#06040e','#a89ce0'),f=gbRamp('#241c42','#04030a','#6a5ca8'),er=gbRamp('#5a4230','#1a100c','#a88460'),ff=fr?1:0,X=st?6:hu?-3:0,w=sw?1.2:-1.2,li='#e8e4ff',tx=(x,y)=>(x*3+y*5)%17===0?.14:(x+y*2)%13===0?-.12:0;
  // Ein Schatten mit Kopf, zwei blassen Augen und einem glatten Fleck, wo der Mund wäre
  const kopf=(x,y,s,ra,i)=>{M.g(x-s*.3,y+s,x-s*.8,y+s*2.6,s*.9,s*1.5,ra,tx);M.k(x,y,s,s*1.12,ra,tx);const zz=zu||(Math.floor(now/700)+i)%9===0;if(!zz){M.p(x+s*.1,y-s*.1,li,s>6?2:1,s>6?2:1);M.p(x+s*.66,y-s*.1,li,s>6?2:1,s>6?2:1)}else{M.p(x+s*.1,y,ra[1],2,1);M.p(x+s*.6,y,ra[1],2,1)}};
  const arm=(p,ra)=>{M.kette(p,ra,tx);const[a,b]=p[p.length-1],[c,d]=p[p.length-2],n=Math.hypot(a-c,b-d)||1,ux=(a-c)/n,uy=(b-d)/n;for(const s of[-.7,-.2,.3,.8])M.g(a,b,a+(ux-uy*s)*5.4,b+(uy+ux*s)*5.4,1.2,.5,ra)};
  // aufgebrochener Acker
  M.v([[2,62],[10,55],[24,57],[38,53],[56,56],[70,54],[80,62]],er,(x,y)=>(x*7+y*3)%11===0?-.2:0);
  // hinten greifen Arme in die Luft
  M.ruck(X*.3,q);arm([[14,44,3.4],[8,30+w,2.6],[ca?12:6,16+w*2,1.8]],f);arm([[30,30,3.4],[25,14-w,2.6],[ca?30:23,-2-w,1.8]],f);arm([[62,42,3.4],[72,30-w,2.6],[ca?70:76,16-w*2,1.8]],f);
  // hintere Reihe
  M.ruck(X*.4,q);M.v([[10,58],[14,36],[26,24],[44,18],[62,32],[72,58]],f,tx);kopf(17,31-ff*.6,5.2,f,1);kopf(29,19+ff*.6,5.8,f,2);kopf(63,29+ff*.6,5.2,f,3);
  // vorne: der Leib, zu dem sie geworden sind
  M.ruck(X*.6,q);M.v([[12,60],[20,42],[32,28],[52,26],[64,42],[70,60]],r,tx);kopf(23,43+ff*.7,5.4,r,4);kopf(62,46-ff*.7,5,r,5);kopf(36,48+ff*.4,4.6,f,6);
  // der große Kopf, ohne eigenes Gesicht: Augen wandern darin
  M.ruck(X,q+(ca?-4:0));M.g(44,26,46,14,8.4,8,r,tx);M.k(47,8,11.4,12.2,r,tx);M.k(50,11,6.4,6,gbMix('#3c3264','#6a5ca8',.35),null,0);
  if(!zu){M.k(50.5,5,2,hu?1:2.4,li,null,0);M.k(56,5.4,1.7,hu?1:2.2,li,null,0);if(ca)for(const[a,b]of[[42,0],[44,12],[52,15]])M.p(a,b,li,2,2)}
  // Namen, die keiner lesen kann, laufen wie Kratzer über den Leib
  for(let i=0;i<9;i++){const a=22+(i*13)%40,b=36+(i*7)%20;M.ln(a,b,a+3,b+(i%2?1:-1),(i+Math.floor(now/900))%3?'#5a4c92':'#b8aef0')}
  // vordere Arme
  M.ruck(X,q);if(st){arm([[38,34,5],[56,34,4],[72,28,2.6]],r);arm([[34,42,4.4],[54,46,3.4],[68,46,2.4]],r)}else if(ca){arm([[36,34,5],[30,16,4],[36,-2,2.6]],r);arm([[56,34,5],[68,20,4],[68,4,2.6]],r)}else{arm([[34,34,5],[28,44,4],[36,54+w*.4,2.6]],r);arm([[56,36,5],[66,44,4],[70,54-w*.4,2.6]],r)}
  return M.aus(L);
};
