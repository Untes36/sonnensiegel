// Sunseal · Hasel, die Feldsegnerin: Aussehen, Werte, Ausrüstung, Zauber und Ultimate
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach vampir.js, vor haselstory.js).
// Naturmagierin für den Anfang: viel Magieschaden, wenig LP. Saatkörner auf Gegnern machen ihre großen Zauber stärker.
// Ihre Geschichte steht in haselstory.js, ihr Stück der Essegilde in gildenruestung.js (rs_hasel).

/* ---------- Werte und Ausrüstung ---------- */
BASE.hasel={n:'Hasel',hp:38,mp:36,atk:4,def:2,mag:14,spd:8,gr:[5.8,6.8,.7,.9,2.8,.7]};
LK.hasel={pid:'hasel',hair:'#4c9a24',hs:'long',fem:1,skin:'#e8b890',legs:'#4a3424',boots:'#5a3a22'};
PFACE.hasel={eye:'round',iris:'#9a8a26',hs:'braid',ey:28,ex:7,fem:1,freck:1};
Object.assign(EQ,{
  haselstab:{n:'Haselstab',s:'w',who:['hasel'],atk:1,mag:5,v:{t:'stab',c:'#7a5230',o:'#8ad05a',h:'baum',fx:'#b8f07a'}},
  nussstab:{n:'Nussknacker',s:'w',who:['hasel'],atk:4,mag:10,p:240,ch:2,v:{t:'stab',k:'nuss',c:'#6a4426',o:'#c8883c',fx:'#ffd890'}},
  rosenstab:{n:'Heckenrose',s:'w',who:['hasel'],atk:3,mag:15,def:2,v:{t:'stab',k:'heckenrose',c:'#5a3a24',o:'#ff9ac0',fx:'#ffc0d8',glow:'#ffd8e8'}},
  farnstab:{n:'Farnkrone',s:'w',who:['hasel'],atk:3,mag:18,p:430,ch:3,v:{t:'stab',k:'farn',c:'#4a5a2a',o:'#a8e07a',fx:'#d8ffb0',glow:'#d8ffb0'}},
  wurzelring:{n:'Stab der alten Wurzel',s:'w',who:['hasel'],atk:4,mag:25,spd:1,p:850,ch:4,v:{t:'stab',k:'altwurzel',c:'#5a3a20',o:'#8affa0',fx:'#a8ffb0',glow:'#c8ffd0'}},
  saatkleid:{n:'Saatkleid',s:'a',who:['hasel'],def:2,mag:3,v:{t:'robe',c:'#8a5a38',trim:'#ece0c0',sash:'#5c8a3a'}},
  wiesenkleid:{n:'Wiesenkleid',s:'a',who:['hasel'],def:6,mag:5,p:210,ch:2,v:{t:'robe',k:'bluete',c:'#6a9a4a',trim:'#f0e8c8',sash:'#ffd86a'}},
  herbstkleid:{n:'Herbstkleid',s:'a',who:['hasel'],def:7,mag:8,p:440,ch:3,v:{t:'robe',k:'laub',c:'#a85a24',trim:'#f0c050',sash:'#7a2a1a'}},
  immergruen:{n:'Immergrün',s:'a',who:['hasel'],def:9,mag:9,p:700,ch:4,v:{t:'robe',k:'laub',c:'#1e5a3a',trim:'#d8f0a0',sash:'#8a6238',glow:'#c8ffb0'}}
});
DEF_EQ.hasel={w:'haselstab',a:'saatkleid',h:null};
// Was Lyra und Ivette beide tragen können, passt auch Hasel: Stäbe, Gewänder, Kopfschutz, Schmuck, Trachten der Gilden
for(const k in EQ){const w=EQ[k].who;if(w.includes('lyra')&&w.includes('ivette')&&!w.includes('hasel'))w.push('hasel')}
FQ_ALLE.push('hasel');
Object.assign(I18N_D,{Hasel:'Hazel',Haselstab:'Hazel Staff',Nussknacker:'Nutcracker',Heckenrose:'Hedge Rose',Farnkrone:'Fern Crown','Stab der alten Wurzel':'Staff of the Old Root',
  Saatkleid:'Seed Dress',Wiesenkleid:'Meadow Dress',Herbstkleid:'Autumn Dress','Immergrün':'Evergreen'});

/* ---------- Bilder der Stäbe und Kleider ---------- */
const haLaub=(M,x,y,a,b,c)=>{M.s([[x,y,.7],[(x+a)/2+.6,(y+b)/2-.6,1.5],[a,b,.4]],smR(c),{rand:1,h:.62})};
Object.assign(SW_BILD,{
  // Zwei Haselnüsse in ihrer grünen Hülle
  nuss(M){smSchaft(M,'#6a4426',1,smR('#5a8a3a'));haLaub(M,3,2,-3.4,-1,'#6aa436');haLaub(M,4,1,10,-1.4,'#8cbc46');for(const[x,y]of[[1.2,-4.4],[6,-6.4]]){M.k(x,y+1.6,3,2.4,smR('#7ab03e'),{rand:1,h:.5});M.k(x,y-.6,2.7,2.9,smR('#c8883c','#4a2410','#ffe8b0'),{rand:1,h:.62});M.p(Math.round(x-1),Math.round(y-2),'#fff0c8')}},
  // Wilde Rose mit Dornen am Schaft
  heckenrose(M,v){smSchaft(M,'#5a3a24',1,smR('#4a8a3a'));for(const[y,s]of[[8,1],[13,-1],[19,1],[25,-1]])M.s([[3.5+s,y,.7],[3.5+s*3.4,y-1.6,.3]],smR('#d8c090'),{rand:1,h:.6});haLaub(M,3,2,-3,1.4,'#5a9a3a');haLaub(M,4,1.6,10,.6,'#5a9a3a');
    for(let i=0;i<5;i++){const a=i*Math.PI*.4-1.57;M.k(3.5+Math.cos(a)*3.5,-4.6+Math.sin(a)*3.4,2.5,2.4,smR('#ff8ab8','#8a1c4a','#fff0f6'),{rand:1,h:.62-Math.cos(a)*.1})}M.k(3.5,-4.6,1.6,1.6,smR('#ffd84a'),{h:.66});M.p(3,-6,v.glow,2,1)},
  // Drei eingerollte Farnwedel
  farn(M,v){smSchaft(M,'#4a5a2a',1,smR('#7aa040'));const f=smR('#8ad05a','#1c4a1e','#f4ffd0');for(const[s,h]of[[-1,-6],[1,-6],[0,-11]]){M.s([[3.5,3,1.1],[3.5+s*4,h+5,1.1],[3.5+s*5,h,1],[3.5+s*3+(s?0:2.4),h-2.4,.9],[3.5+s*2,h,.6]],f,{rand:1,h:s<0?.64:.54});M.p(Math.round(3.5+s*3),h,v.glow)}},
  // Ring aus drei verflochtenen Wurzeln, in der Mitte ein junger Trieb
  altwurzel(M,v){smSchaft(M,'#5a3a20',2,smR('#8a6238'));for(let i=0;i<36;i++){const a=i*Math.PI/18,r=6.4+Math.sin(a*6)*.9;M.k(3.5+Math.cos(a)*r,-5+Math.sin(a)*r,1.1,1.1,smR(i%6<3?'#8a5a34':'#b8844e','#2a1408','#ffe0b0'),{rand:i%2,h:.66-Math.cos(a)*.12-Math.sin(a)*.16})}
    M.s([[3.5,-1,.6],[3.5,-6,.6]],smR('#6aa436'),{h:.62});haLaub(M,3.4,-4,.4,-7.6,'#8ad05a');haLaub(M,3.8,-4,6.8,-8,'#a8e07a');M.p(3,-10,v.glow,2,2);M.p(-2,-9,v.glow);M.p(9,-2,v.glow)}
});
// Kleid mit einem Saum und Kragen aus Blättern
{const F=['#d8742a','#e8b040','#b8401e'],G=['#5aa044','#8ac85a','#3a7a3a'],f=(a,i)=>smR((a.glow?G:F)[i%3]),e=ERUEST.laub={},z={
  b(M,a){for(let i=0;i<6;i++)M.v([[6.6+i*2.2,27.6],[8.8+i*2.2,27.8],[7.8+i*2.2,31.4]],f(a,i),{rand:1,h:.6});for(const[x,y,i]of[[10,16,0],[13,17.4,1],[16,16,2]])M.k(x,y,1.7,1.2,f(a,i),{rand:1,h:.62});if(a.glow)for(const[x,y]of[[10,22],[14,24]])M.p(x,y,a.glow)},
  s(M,a){M.k(12.8,14.8,3.8,2.4,smR(a.c),{rand:1,h:.6});for(const[x,y,i]of[[10,16.4,0],[13,17.4,1],[16,16.4,2]])M.k(x,y,1.8,1.3,f(a,i),{rand:1,h:.62})},
  p(M,a){smSeiten((X,h)=>{M.k(X(21),57,10.6,5.6,smR(a.c),{rand:1,h});for(const[d,y,i]of[[11,56,0],[17,53,1],[23,52,2],[29,55,0]])M.k(X(d),y,3.4,2.4,f(a,i),{rand:1,h:h+.06})});smBrosche(M,a.glow||a.trim)}};
  for(const t of['b','s'])e[t]=(A,a)=>z[t](smAuf(A),a);e.p=(D,a)=>z.p(smAufP(D),a);
  e.v=(A,a,r)=>{for(let i=0;i<5;i++)A(3+i*2,21,2,2,(a.glow?G:F)[i%3]);if(!r)for(const x of[5,8])A(x,12,2,1,(a.glow?G:F)[1])};e.q=(A,a)=>{for(let i=0;i<4;i++)A(5+i*2,21,2,2,(a.glow?G:F)[i%3])}}

/* ---------- Figur und Porträt ---------- */
const HA_GOLD=heRamp('#e0a840'),HA_BLATT=(M,x,y,d=1)=>{M.p(x,y,'#b8e070',2,1);M.p(x+(d>0?1:0),y-1,'#7ab83e');M.p(x+(d>0?0:1),y+1,'#4a7a28')};
HELD.haar.hasel={fem:1,
  hinten(M,{h,w,z}){
    for(const[a,b]of[[13.8,0],[16.2,1],[18,2.4]])M.s([[a,5,2.6],[a+1.4+z*.3,10+b*.3,2.5],[a+.4+z*.8+w,15+b*.4,2.1],[a+1.8+z*1.4+w,19+b*.3-z*.3,1.3],[a+1+z*2+w,22+b*.3-z*.6,.5]],h,{rand:1,h:.46,bis:HA_GOLD,glanz:[.4,.2,.12]});
    HA_BLATT(M,17+w,12);HA_BLATT(M,19+w+z,17,-1)},
  vorn(M,{h,w}){M.k(12.8,3.9,5.5,5.2,h,{h:.46});
    M.s([[13,3,1.7],[15.4,7,1.8],[14.8+w*.4,11.4,1.3],[15.6+w*.6,15,.5]],h,{rand:1,glanz:[.4,.24,.14]});
    M.s([[11.2,-.6,1.4],[15.2,0,2],[18,4,1.6],[18.2+w*.4,9,.6]],h,{rand:1,glanz:[.35,.3,.18]});
    M.s([[11.4,-.4,1.3],[8.2,.8,1.7],[5.8,4.2,1.2],[5.4,9,.5]],h,{rand:1,glanz:[.45,.32,.16]});
    // Haselzweig im Haar
    M.ln(8,-.4,17,-1.4,'#6a4426');M.ln(15,-1.6,17.6,-4.2,'#6a4426');M.ln(9.6,-.8,8.4,-3.4,'#6a4426');HA_BLATT(M,17,-5);HA_BLATT(M,7,-4,-1);HA_BLATT(M,12,-2);HA_BLATT(M,18,-1,-1);M.p(10,-2,'#f0c060',1,2)}};
HE_KARTE.hasel={l:16,mehr(M,o,art){const x=art==='seite'?8:7;M.ln(x-3,1,x+4,1,'#6a4426');HA_BLATT(M,x-3,-1,-1);HA_BLATT(M,x+3,-1);HA_BLATT(M,x,0)}};
HELD.gesicht.hasel={fem:1,auge:'weich',ey:28,hinten(M,h){M.k(32,21,18,15,h,{h:.4})},vorn(M,h){}};
const haBlatt=(M,x0,y0,r,l,f='#7ab83e')=>{const c=Math.cos(r),s=Math.sin(r),p=(a,b)=>[x0+a*c-b*s,y0+a*s+b*c],B=l*.36,P=[p(0,0),p(l*.25,-B),p(l*.6,-B*.95),p(l,0),p(l*.6,B*.95),p(l*.25,B)];
  M.form(P,M.lin(...p(l*.3,-B),...p(l*.5,B),[[0,aMix(f,'#fdf8b0',.55)],[.5,f],[1,aMix(f,'#0c2a10',.5)]]));M.ink(P.concat([P[0]]),2.4);M.ink([p(0,0),p(l*.5,1),p(l*.92,0)],2,aMix(f,'#0c2a10',.6),.8);
  for(const t of[.3,.52])for(const v of[-1,1])M.ink([p(l*t,0),p(l*(t+.16),v*B*.62)],1.5,aMix(f,'#0c2a10',.6),.65)};
const haZweig=(M,P,w)=>{M.ink(P,w+4,M.INK,1,t=>1-t*.6);M.ink(P,w,'#8a5a34',1,t=>1-t*.6);M.ink(P.map(([a,b])=>[a-1,b-1.5]),w*.3,'#d09a60',.8,t=>1-t*.6)};
ANIME.hasel={haut:'#f6cfac',auge:['#2a3410','#6a7a1e','#b8a83a','#ffe48a'],brauf:'#3c4a1c',freck:1,q:{...aHaar('#1c3014','#35561f','#5a8a34','#8cb84a','#e8b850','#f4ffd0')},
  hinten(M,q){M.form([[210,300],[190,200],[240,110],[430,110],[478,200],[498,340],[520,470],[500,600],[160,600],[140,470],[170,340]],q.tief);
    for(const s of[-1,1])M.locks([[[334+s*106,180],[334+s*166,290],[334+s*138,390],[334+s*196,490],[334+s*166,610],88],[[334+s*116,240],[334+s*186,350],[334+s*166,450],[334+s*222,560],72],[[334+s*88,300],[334+s*122,420],[334+s*96,510],[334+s*130,630],80]],q,{h:0,n:15,pr:M.PS})},
  // feine grüne Ranke auf der Haut, vom Hals zur Wange
  nach(M){const f='#5c8a34';for(const P of[[[412,398],[398,386],[402,368],[390,352],[396,338]]]){M.ink(P,3.4,f,.8,()=>1)}for(const[x,y,r]of[[400,384,2.6],[402,368,-.3],[391,353,3],[396,340,-1.2]]){M.x.save();M.x.translate(x,y);M.x.rotate(r);M.x.beginPath();M.x.ellipse(7,0,7,3.2,0,0,7);M.x.fillStyle='#7aa844';M.x.fill();M.x.restore()}},
  schmuck(M){ // Kragen aus Haselblättern, Wurzelring an einer Schnur
    for(const s of[-1,1])for(let i=0;i<5;i++){const a=334+s*(104-i*19),b=512+i*14;haBlatt(M,a,b,s>0?.5-i*.1:Math.PI-.5+i*.1,52,i%2?'#6aa436':'#8cbc46')}
    M.ink([[270,506],[300,552],[332,572]],3,'#3a2416',1,()=>1);M.ink([[398,506],[368,552],[336,572]],3,'#3a2416',1,()=>1);
    for(let i=0;i<3;i++){const P=[];for(let k=0;k<=18;k++){const t=k/18*6.283,r=17+Math.sin(t*4+i*2.1)*3.4;P.push([334+Math.cos(t)*r,582+Math.sin(t)*r])}M.ink(P,7,M.INK,1,()=>1);M.ink(P,4,['#b07a46','#8a5a34','#d0a068'][i],1,()=>1)}},
  vorn(M,q){aKappe(M,q,A_KAPPE);
    for(const s of[-1,1])M.locks([[[334+s*102,170],[334+s*134,270],[334+s*108,360],[334+s*146,450],[334+s*116,560],50]],q,{n:14});
    M.locks([[[322,62],[246,96],[204,180],[204,330],62],[[328,62],[416,90],[464,170],[462,326],62],[[320,68],[258,126],[226,206],[218,300],54],[[330,68],[404,120],[446,196],[444,306],56],[[320,72],[284,134],[254,206],[244,288],48],[[328,74],[382,134],[416,204],[426,286],50],[[322,76],[306,140],[282,204],[272,260],42],[[326,76],[360,140],[392,200],[398,266],46]],q,{n:13,pr:M.PK});
    M.glanz(q,{y:226});M.ink(A_UM,4);
    // Haselzweige wachsen aus dem Haar
    haZweig(M,[[196,196],[232,132],[286,92],[340,80],[398,92],[446,136],[470,196]],8);haZweig(M,[[246,118],[226,78],[232,40]],7);haZweig(M,[[424,112],[450,74],[446,34]],7);haZweig(M,[[230,84],[206,66],[194,44]],5);haZweig(M,[[446,82],[472,68],[486,46]],5);
    for(const[x,y,r,l,f]of[[232,46,-1.9,40],[232,62,-.5,32,'#9cc84e'],[198,50,-2.7,34],[446,40,-1.3,40],[448,60,-2.6,30,'#9cc84e'],[482,52,-.5,34],[206,176,2.6,44],[222,146,-2.7,40,'#9cc84e'],[268,102,-2.1,42],[300,88,-.9,36,'#9cc84e'],[372,84,-1.9,36],[410,98,-.7,42,'#9cc84e'],[446,138,-.2,44],[464,180,.6,42,'#e0a840']])haBlatt(M,x,y,r,l,f);
    // zwei Haselnüsse
    for(const[x,y]of[[338,84],[352,92]]){M.x.beginPath();M.x.ellipse(x,y,11,12,0,0,7);M.x.fillStyle=M.rad(x-4,y-4,16,[[0,'#f4c88a'],[.5,'#b87838'],[1,'#6a3a18']]);M.x.fill();M.x.lineWidth=2.6;M.x.strokeStyle=M.INK;M.x.stroke()}}};

/* ---------- Zauber: Werte ---------- */
if(!ELN.natur){ELN.natur='Natur';ELC.natur='#a8e07a';I18N_D.Natur='Nature'}
Object.assign(SK,{
  dornenstich:{n:'Dornenstich',mp:4,t:'en',el:'natur',d:'Ein Pfeil aus Dornen durchbohrt einen Gegner.'},
  wurzelgriff:{n:'Wurzelgriff',mp:7,t:'en',el:'natur',d:'Wurzeln packen den Gegner. Er handelt 2 Runden lang als Letzter.'},
  saatkorn:{n:'Saatkorn',mp:8,t:'en',el:'natur',d:'Pflanzt ein Saatkorn. Es platzt am Ende der nächsten Runde mit großer Kraft.'},
  dornenhecke:{n:'Dornenhecke',mp:9,t:'party',el:'natur',d:'Schützt die Gruppe 3 Runden lang mit Dornen. Wer angreift, verletzt sich.'},
  blaettersturm:{n:'Blättersturm',mp:13,t:'all',el:'natur',d:'Scharfe Blätter treffen alle Gegner. Saatkörner platzen dabei sofort.'},
  bluetenmeer:{n:'Blütenmeer',mp:16,t:'all',el:'natur',bond:1,d:'Blumen brechen unter allen Gegnern auf. Ihr Duft heilt die Gruppe etwas.'}
});
LEARN.hasel=[['dornenstich',1],['wurzelgriff',2],['saatkorn',4],['dornenhecke',6],['blaettersturm',9],['analyse',1]];
BOND.hasel='bluetenmeer';LB.hasel={n:'Tausend Wurzeln'};UL_FARBE.hasel=['#b8f07a','#2a4a14'];
SK_ART.hilfe.push('dornenhecke');
Object.assign(WK,{lahm:{n:'Langsam',i:'schnecke'},saat:{n:'Saatkorn',i:'saat'},hecke:{n:'Dornenhecke',gut:1,i:'dornen'}});
Object.assign(WK_B,{
  schnecke:['.........','..eee..n.','.eEEEe.n.','eEeeEe.nn','eEeEEe.nn','eEEEe.nnn','.eee.nnn.','nnnnnnnn.','.........'],
  saat:['.........','.ee...ee.','.eEe.eEe.','..eEeEe..','...eEe...','....E....','..nnnnn..','.nNnnnNn.','..NNNNN..'],
  dornen:['...w.....','...nw..E.','.wnn..Ee.','...nn.e..','....nnw..','.E.w.nn..','.eE...nn.','..e.wnn..','......w..']});
// Mit elemente.js bekommen Hasel und ihre Ultimate dort ein Element
if(typeof EL_HELD!=='undefined')EL_HELD.hasel=['feuer','natur'];
if(typeof EL_ULTIMATE!=='undefined')EL_ULTIMATE.hasel='natur';

/* ---------- Zauber: Wirkung ---------- */
const HA_SAAT=2.7,HA_HECKE=.65;
function haPflanze(u,t){
  if(t.hp<=0)return;const st=rsAn(u);// Erste Ernte (gildenruestung.js) macht Saatkörner stärker
  t.saatD=Math.round(magi(u,t,HA_SAAT)*(st>2?2:st>1?1.5:1));setBuf(t,'saat',2);const[x,y]=eC(t);fx(x,y-t.s*10-8,'Saatkorn','#c8f08a')}
// Das Saatkorn platzt: Triebe schießen aus dem Gegner, oben öffnet sich eine Blüte
function haPlatzt(t){
  const d=t.saatD||0;delete t.saatD;if(t.buf){delete t.buf.saat;if(!Object.keys(t.buf).length)delete t.buf}if(!d||t.hp<=0)return;
  const[x,y]=eC(t),f=eF(t)[1];
  tkBild(260,k=>tkSchein(x,y,10+k*26,'#e8ffb0',k),{hell:1});
  for(let i=0;i<7;i++){const w=-Math.PI/2+(i-3)*.42,l=30+t.s*7-Math.abs(i-3)*3;tkRanke(q=>[x+Math.cos(w)*l*q+Math.sin(q*6+i)*3,f-4+Math.sin(w)*l*q*1.25],980,{br:3.6,warten:i*18,hinten:i%2})}
  haBluete(x,y-6,16+t.s*4,900,120);tkRing(x,f,50+t.s*6,'#b8f07a',640,.32,5);tkStern(x,y,38,'#e8ffb0',8,420);tkSplitter(x,y,20,['#8ad85a','#5a3a20','#d8f0a0','#ffb8d0'],1.1);
  shake(6,320);hurt(t,d,1,{el:'natur',heavy:1})}
Object.assign(HK_PSK,{
  async dornenstich(u,c){const t=retarget(c.t);if(!t)return;await castP(u,'#a8e07a');await fxOrb(pC(u),eC(t),'#a8e07a',250,4);
    hurt(t,magi(u,t,1.7),1,{el:'natur'});await sleep(340);await uncastP(u);quiet();await afterHit(t)},
  async wurzelgriff(u,c){const t=retarget(c.t);if(!t)return;await castP(u,'#c09a5a');shake(4,360);hurt(t,magi(u,t,1.75),1,{el:'natur',heavy:1});
    if(t.hp>0){setBuf(t,'lahm',3);const[x,y]=eC(t);fx(x,y-t.s*10-8,'Langsam','#d8c090')}await sleep(560);await uncastP(u);quiet();await afterHit(t)},
  async saatkorn(u,c){const t=retarget(c.t);if(!t)return;await castP(u,'#c8f08a');await fxOrb(pC(u),eC(t),'#c8f08a',420,3);
    haPflanze(u,t);tkRuf('keimt',t);sfx('ok');await sleep(480);await uncastP(u);quiet()},
  async dornenhecke(u){await castP(u,'#8ad06a');for(const m of alivePa()){const[x,y]=pC(m);m.heckeD=Math.round(u.st.mag*HA_HECKE);setBuf(m,'hecke',3);fx(x,y-20,'Dornen','#c8f08a');await sleep(70)}
    sfx('heal');await sleep(640);await uncastP(u);quiet()},
  async blaettersturm(u){const ts=aliveEn().sort((a,b)=>eC(b)[0]-eC(a)[0]);await castP(u,'#a8e07a');
    for(const t of ts){hurt(t,magi(u,t,1.45),1,{el:'natur'});await sleep(90)}await sleep(260);
    const s=ts.filter(t=>t.hp>0&&t.saatD);for(const t of s){haPlatzt(t);await sleep(150)}
    await sleep(s.length?520:200);await uncastP(u);quiet();await kuAlle(ts)},
  async bluetenmeer(u){const ts=aliveEn();await castP(u,'#ffb8d8');for(const t of ts){hurt(t,magi(u,t,1.8),1,{el:'natur',heavy:1});await sleep(80)}
    await sleep(260);for(const m of alivePa()){const v=Math.min(m.st.mhp-m.hp,Math.round(m.st.mhp*.12+u.st.mag*.4));if(v>0){m.hp+=v;const[x,y]=pC(m);tkHeilung(x,y,'#ffb8d0','#ffffff','bluete');healFx(m,v)}}
    sfx('heal');await sleep(620);await uncastP(u);quiet();await kuAlle(ts)}
});
// Am Ende der Runde platzen die reifen Saatkörner, danach gilt die gewohnte Reihenfolge
{const alt=roundEnd;roundEnd=async function(){
  const reif=aliveEn().filter(t=>t.buf&&t.buf.saat===1&&t.saatD);
  for(const t of reif){if(t.hp<=0)continue;haPlatzt(t);await sleep(620);if(!B)return;await afterHit(t);if(!B)return}
  if(reif.length)await phaseCheck();
  return alt()}}
// Dornenhecke: Wer einen geschützten Helden trifft, bekommt einmal je Zug die Dornen ab
{const alt=konter;konter=async function(e){
  if(B&&e.hp>0){const m=B.pa.find(m=>m.hp>0&&m.hitT===B.tid&&m.buf&&m.buf.hecke);
    if(m&&aliveEn().length){const[x,y]=eC(e),f=eF(e)[1];for(let i=0;i<4;i++){const v=i<2?-1:1,h=i%2?30:18;tkRanke(q=>[x+v*(26-q*24),f+3-Math.sin(q*1.6)*h],620,{br:3,warten:i*25})}
      tkStern(x,y,24,'#d8f0a0',6,320);hurt(e,Math.max(1,Math.round(m.heckeD*rnd(.9,1.1)-e.st.def*.25)),1,{el:'natur'});await sleep(300);await afterHit(e);if(!B)return}}
  return alt(e)}}
// Der Auto-Knopf: Saat auf zähe Gegner, Sturm gegen viele, sonst der Dornenstich
function haAuto(m){
  const kann=k=>skillsOf(m).includes(k)&&m.mp>=SK[k].mp,en=aliveEn(),zaeh=en.find(e=>!e.saatD&&e.hp>m.st.mag*4);
  if(en.length>2&&kann('blaettersturm'))return{type:'sk',k:'blaettersturm'};
  if(zaeh&&kann('saatkorn'))return{type:'sk',k:'saatkorn',t:zaeh};
  return kann('dornenstich')?{type:'sk',k:'dornenstich',t:en.slice().sort((a,b)=>a.hp-b.hp)[0]}:null}

/* ---------- Zauber: Bilder ---------- */
// Blüte, die sich öffnet: r Größe
function haBluete(x,y,r,ms=900,warten=0,F=['#c83a78','#ff8ab8','#ffe0ec'],flach=.8){tkBild(ms,k=>{const q=EASE.o(ulK(k,0,.4)),a=1-ulK(k,.75,1);g.translate(x,y);g.scale(1,flach);
  for(const[n,l,b,c,d]of[[6,1,.42,F[0],0],[6,.8,.36,F[1],.5],[5,.5,.26,F[2],.2]])for(let i=0;i<n;i++){const w=i/n*Math.PI*2+d+k*.4;g.save();g.rotate(w);g.globalAlpha=a*.95;const L=r*l*q,B_=r*b*q;ulVieleck([[0,0],[L*.45,-B_],[L*.92,-B_*.5],[L,0],[L*.92,B_*.5],[L*.45,B_]],c);g.restore()}
  ulKreis(0,0,r*.2*q,'#ffd84a',a);ulKreis(-r*.05,-r*.06,r*.1*q,'#fff8c8',a)},{warten})}
// Einzelnes Blatt mit Mittelrippe
function haBlattK(x,y,w,s,c,a){g.save();g.translate(x,y);g.rotate(w);g.scale(s,s);g.globalAlpha=a;ulVieleck([[-7,0],[-3,-3.4],[3,-3],[8,0],[3,3],[-3,3.4]],'#1c3010');ulVieleck([[-6,0],[-2.6,-2.6],[2.6,-2.2],[6.6,0],[2.6,2.2],[-2.6,2.6]],c);g.fillStyle='#f0ffc8';g.fillRect(-5,-.4,10,.8);g.restore()}
const HA_LAUB=['#5aa83a','#8ad85a','#c8e86a','#e8b040','#3a7a2a'];
Object.assign(TK,{
  // Ein gewundener Dornenpfeil fliegt los, beim Einschlag bricht ein Kranz aus Dornen auf
  dornenstich:{col:'#a8e07a',z:5,vor(z){const[x,y]=pC(z.u);tkBild(300,k=>{for(let i=0;i<8;i++){const w=i*.785+k*4,r=24*(1-k);haBlattK(x-14+Math.cos(w)*r,y-8+Math.sin(w)*r,w,.6,HA_LAUB[i%3],k)}});return 240},
    orb(a,b,q){const A=[a[0]-14,a[1]-8],[x,y]=tkFlug(A,b,q,7),w=tkWinkel(A,b,Math.min(.97,q),7);tkSchweif(A,b,q,7,4,['#f0ffd0','#a8e07a','#4a9a3a']);g.save();g.translate(x,y);g.rotate(w);ulVieleck([[13,0],[2,-4],[-22,-1.6],[-22,1.6],[2,4]],'#1c1008');ulVieleck([[11,0],[2,-2.8],[-21,-.8],[-21,.8],[2,2.8]],'#8a5a34');
      for(let i=0;i<5;i++){const X=1-i*4.6,s=i%2?1:-1;ulVieleck([[X,s],[X-4,s*6.4],[X-3,s*.8]],'#e8d8a0')}g.strokeStyle='#8ad85a';g.lineWidth=1.4;g.beginPath();for(let i=0;i<=20;i++)g.lineTo(4-i*1.2,Math.sin(i*.9+q*20)*3);g.stroke();g.restore()},
    trifft(t,x,y){for(let i=0;i<9;i++){const w=i*.698+.2,L=22+t.s*4+(i%2)*9;tkBild(560,k=>{const q=EASE.o(Math.min(1,k*4)),a=1-ulK(k,.55,1),c=Math.cos(w),n=Math.sin(w);g.globalAlpha=a;for(const[b,f]of[[3.4,'#1c1008'],[2.2,'#6aa03a'],[.8,'#e8ffb0']])ulVieleck([[x-n*b,y+c*b],[x+c*L*q,y+n*L*q],[x+n*b,y-c*b]],f)})}
      tkStern(x,y,26,'#e8ffb0',6,340);tkFunken(x,y,20,['#a8e07a','#e8ffb0','#5aa83a'],{ang:Math.PI,spread:1,vmin:50,vmax:190,g:70})}},
  // Armdicke Wurzeln kommen aus dem Boden und wickeln sich um den Gegner
  wurzelgriff:{col:'#c09a5a',z:6,vor(z){const t=z.t;if(!t)return;const[a,b]=pF(z.u),[x,f]=eF(t),y=eC(t)[1],h=(f-y)*1.7+8,r=11*t.s+6;tkGrund('#1c1406',.5,1700);ulRisse(x,f,1400,'#c8a050',9,54);
      for(let j=0;j<2;j++)tkRanke(q=>[a-10+(x-a+10)*q,b-2+(f-b+2)*q+Math.sin(q*12+j*3)*5],760,{br:4,hinten:1,dorn:0});
      // Schlingen: der hintere Teil liegt hinter dem Gegner, der vordere davor
      for(const vorn of[0,1])tkBild(1500,k=>{const q=EASE.o(ulK(k,.16,.5)),zu=1-.22*ulK(k,.5,.62),al=1-ulK(k,.86,1),N=70;g.lineCap='round';for(const[c,w,o]of[['#1c1008',7.4,0],['#6a4424',5.4,0],['#b08850',1.6,-1.4]]){g.strokeStyle=c;g.lineWidth=w;g.globalAlpha=al;for(let i=0;i<N*q;i++){const p=j=>{const v=j/N,W_=v*Math.PI*6.4;return[x+Math.cos(W_)*r*zu*(1-v*.35),f+2-v*h+Math.sin(W_)*r*.26,Math.sin(W_)]},A=p(i),E=p(i+1);if((A[2]>0)!==!!vorn)continue;g.beginPath();g.moveTo(A[0],A[1]+o);g.lineTo(E[0],E[1]+o);g.stroke()}}},{hinten:!vorn});return 520},
    trifft(t,x,y){const f=eF(t)[1];tkSplitter(x,f-4,18,['#5a3a20','#8a6238','#4a4030','#8ad85a'],1);tkRing(x,f,44,'#d8b060',560,.32,4);tkGlanz(x,y,30,'#c8f08a',380,.4);sfx('back')}},
  // Ein leuchtendes Korn fliegt im hohen Bogen und schlägt Wurzeln
  saatkorn:{col:'#c8f08a',z:5,vor(z){tkGrund('#10200a',.4,1500);return 200},
    orb(a,b,q){const A=[a[0]-10,a[1]-12],[x,y]=tkFlug(A,b,q,52);tkSchweif(A,b,q,52,3.4,['#ffffe0','#c8f08a','#6ab04a']);tkSchein(x,y,16,'#e8ffb0',.8);g.save();g.translate(x,y);g.rotate(q*14);g.globalAlpha=1;ulVieleck([[-5,0],[-2,-3.6],[3,-3],[6,0],[3,3],[-2,3.6]],'#3a2008');ulVieleck([[-4,0],[-1.6,-2.6],[2.4,-2],[4.8,0],[2.4,2],[-1.6,2.6]],'#e0a048');g.fillStyle='#fff0c0';g.fillRect(-1,-2,3,1);g.restore()},
    keimt(t){const[x,y]=eC(t),f=eF(t)[1];tkStern(x,y,20,'#e8ffb0',6,320);tkRing(x,y,26,'#c8f08a',520,1,3);for(let i=0;i<4;i++){const v=i<2?-1:1,h=i%2?20:12;tkRanke(q=>[x+v*q*h,y+Math.sin(q*3)*h*.6*(i%2?1:-1)],900,{br:2.6,dorn:0,warten:120+i*50})}
      tkBild(1000,k=>{const q=EASE.o(ulK(k,.15,.6)),a=1-ulK(k,.8,1);g.globalAlpha=a;g.strokeStyle='#5aa83a';g.lineWidth=2.4;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-14*q);g.stroke();for(const s of[-1,1])haBlattK(x+s*6*q,y-15*q,s>0?-.5:Math.PI+.5,.9*q,HA_LAUB[1],a)})}},
  // Dornige Ranken wachsen vor der Gruppe zu einer blühenden Hecke
  dornenhecke:{col:'#8ad06a',z:7,vor(z){tkGrund('#0c200a',.45,2000);const L=alivePa();L.forEach((m,i)=>{const[x,f]=pF(m);tkRing(x,f,26,'#a8e07a',760,.32,3,i*90);
      for(let j=0;j<5;j++){const v=j-2,h=24+(j%2)*9;tkRanke(q=>[x-15+v*3+Math.sin(q*7+j)*4,f+3-q*h],1700,{br:3.4,warten:i*90+j*40,hinten:j%2})}
      tkRanke(q=>[x-28+q*24,f-8-Math.sin(q*Math.PI)*13],1600,{br:3,warten:i*90+160});for(const[a,b]of[[-20,-14],[-12,-26],[-9,-9]])haBluete(x+a,f+b,5,1300,i*90+420)});return 420}},
  // Eine Wand aus Wind und Blättern fegt von rechts nach links über das Feld
  blaettersturm:{col:'#a8e07a',z:8,vor(z){tkGrund('#12300c',.6,2000);const my=ulMitte(z.ts)[1]-18,P=tkRnd(130,i=>[rnd(0,.62),rnd(-62,42),rnd(.5,1.25),rnd(0,7),i%5,rnd(-14,14)]);
      tkBild(1700,k=>{g.globalCompositeOperation='lighter';for(let i=0;i<15;i++){const q=ulK(k,i*.03,i*.03+.42),X=W+70-q*(W+210),Y=my-56+i*7.4;g.globalAlpha=.34*Math.sin(q*Math.PI);ulVieleck([[X,Y],[X+110,Y-1.6-i%3],[X+150,Y],[X+110,Y+1.6]],i%3?'#d8ffb0':'#ffffff')}g.globalCompositeOperation='source-over';
        for(const[d,h,s,p,c,w]of P){const q=(k-d)/.38;if(q<0||q>1)continue;haBlattK(W+20-q*(W+60),my+h+Math.sin(q*7+p)*w,q*16+p,s,HA_LAUB[c],Math.min(1,q*6,(1-q)*6))}});return 430},
    trifft(t,x,y){for(let i=0;i<4;i++)tkHieb(x,y+(i-1.5)*8,[-.2,.15,-.08,.24][i],28+t.s*4,i%2?'#e8ffb0':'#8ad85a',3,340,i*45);tkFunken(x,y,14,['#8ad85a','#e8b040','#e8ffb0'],{ang:Math.PI,spread:.6,vmin:70,vmax:210,g:40});
      tkBild(620,k=>{for(let i=0;i<7;i++)haBlattK(x-k*46-i*3,y+(i-3)*8*(1+k),k*9+i,.7,HA_LAUB[i%5],1-k)})}},
  // Eine Wiese breitet sich aus, unter jedem Gegner öffnet sich eine riesige Blüte
  bluetenmeer:{col:'#ffb8d8',z:9,vor(z){tkGrund('#2a1030',.55,2300);const[mx,my]=ulMitte(z.ts),F=[['#ff8ab8','#ffe0ec'],['#ffffff','#e8f0ff'],['#c8a0ff','#f0e0ff'],['#ffd86a','#fff8d0']],P=tkRnd(90,i=>{const w=rnd(0,6.28),r=Math.sqrt(Math.random());return[mx+Math.cos(w)*r*140,my+4+Math.sin(w)*r*34,r*.35,rnd(2,3.8),i%4]}).sort((a,b)=>a[1]-b[1]);
      tkBild(2200,k=>{const a=1-ulK(k,.86,1);for(const[x,y,d,r,c]of P){const q=EASE.o(ulK(k,d,d+.14));if(q<=0)continue;g.globalAlpha=a;g.fillStyle='#4a9a3a';g.fillRect(x,y-r*q,1,r*1.6*q);for(let i=0;i<5;i++){const w=i*1.257;ulKreis(x+Math.cos(w)*r*.8*q,y-r*1.4*q+Math.sin(w)*r*.6*q,r*.62*q,F[c][0],a)}ulKreis(x,y-r*1.4*q,r*.45*q,c===3?'#c86a1a':'#ffe07a',a)}},{hinten:1});
      z.ts.forEach((t,i)=>{const[x,f]=eF(t);haBluete(x,f+2,30+t.s*8,1300,430+i*80,undefined,.42)});
      const B_=tkRnd(40,()=>[rnd(20,300),rnd(0,.6),rnd(0,6),rnd(-16,16)]);tkBild(2100,k=>{for(const[x,d,p,s]of B_){const q=(k-d)/.4;if(q<0||q>1)continue;g.save();g.globalAlpha=Math.sin(q*Math.PI);g.translate(x+s*q+Math.sin(q*6+p)*6,150-q*130);g.rotate(q*6+p);ulVieleck([[-3.4,0],[0,-1.8],[3.4,0],[0,1.8]],p>3?'#ffb8d8':'#ffffff');g.restore()}});return 620},
    trifft(t,x,y){const f=eF(t)[1];ulSaeule(x,f,11+t.s*4,'#ffe0f0','#ff8ab8',700,.6);tkStern(x,y,34,'#ffe0ec',8,440);tkRing(x,f,50,'#ffb8d8',640,.32,5);tkFunken(x,y,22,['#ff8ab8','#ffe0ec','#ffe07a'],{vmin:40,vmax:160,g:40})}}
});

/* ---------- Ultimate: Tausend Wurzeln ---------- */
// Der Boden reißt auf, Wurzeln so dick wie Türme flechten einen Ring um die Gegner und schließen ihn.
// Danach ist es still, und überall wachsen Blumen. In jedem Überlebenden steckt ein Saatkorn.
LBK.hasel=async function(u){
  const ens=aliveEn(),[mx,my]=ulMitte(ens);
  ulBuehne(5600,['#0a1a1c','#2a5a3a','#e8c870'],['#4a3a20','#120c06'],(k,a)=>{
    g.save();g.globalCompositeOperation='lighter';tkSchein(mx,UL_BODEN,150,'#ffe08a',a*.35);g.restore();ulBerge('#1a3a2c',26,2.1,a);
    // Hinten steigen schwarze Wurzeln in den Himmel und neigen sich zueinander
    for(let i=0;i<13;i++){const X=i*28-8,q=EASE.o(ulK(k,.1+(i*5%13)*.018,.5)),h=(54+(i*17)%34)*q,n=(mx-X)*.22*q;g.globalAlpha=a;for(const[b,c]of[[7,'#0c1a10'],[3,'#1c3420']])ulVieleck([[X-b,UL_BODEN+2],[X-b*.5+n*.4,UL_BODEN-h*.6],[X+n,UL_BODEN-h],[X+b*.5+n*.4,UL_BODEN-h*.6],[X+b,UL_BODEN+2]],c)}});
  ulAura(u,'#b8f07a',1300);await castP(u,'#b8f07a');shake(4,1600*spdF());
  ulRisse(mx,my,3600,'#c8ff7a',16,170);await sleep(700);
  // Wurzeln laufen von Hasel aus durch den Boden
  const[a,b]=pF(u);for(let i=0;i<9;i++)tkRanke(q=>[a-8+(mx-a+8)*q,b+(my-b)*q+Math.sin(q*8+i*1.4)*(6+i*3)],1900,{br:4.4,hinten:1,warten:i*45,dorn:0});
  await sleep(620);shake(9,900*spdF());
  // Der Ring: hinten herum hinter den Gegnern, vorn davor
  const R=Math.max(62,...ens.map(t=>Math.abs(eF(t)[0]-mx)+t.s*13+16));
  for(const vorn of[0,1])ulBild(2700,k=>{const q=EASE.o(ulK(k,0,.32)),zu=1-.45*EASE.i(ulK(k,.5,.66)),al=1-ulK(k,.8,.95);g.save();g.lineCap='round';
    for(let i=0;i<18;i++){const w=i/18*Math.PI*2,s=Math.sin(w);if((s>.02)!==!!vorn)continue;const x=mx+Math.cos(w)*R*zu,y=my+3+s*R*.3*zu,h=(74+(i*23)%30)*q,n=(mx-x)*(.2+.5*(1-zu)*1.6);
      const P=v=>[x+n*v*v+Math.sin(v*7+i)*5*(1-v*.4),y-h*v+(1-zu)*22*v*v];for(const[c,d,o]of[['#140c06',11,0],['#6a4424',8.6,0],['#a87a48',3,-2.2]]){const A=[],I=[];for(let j=0;j<=12;j++){const v=j/12,[X,Y]=P(v),z=Math.max(.3,d*(1-v*.82))/1.6;A.push([X-z+o,Y]);I.unshift([X+(o?z*.2:z)+(o?o:0),Y])}g.globalAlpha=al;ulVieleck(A.concat(I),c)}
      for(let j=2;j<10;j+=2){const[X,Y]=P(j/12),v=(i+j)%4<2?1:-1;g.globalAlpha=al*q;ulVieleck([[X+v*2,Y-2],[X+v*10,Y-6],[X+v*2,Y+2]],'#e0c890')}}
    g.restore()},!vorn);
  await sleep(1330);
  // Der Ring schließt sich
  sfx('back');await sleep(420);ulBlitz(420,'#f0ffd0',.85);
  for(const t of ens){const[x,y]=eF(t);for(let i=0;i<5;i++){const v=(i-2)*8*Math.max(1,t.s*.7),h=(80-Math.abs(i-2)*14)*(1+t.s*.1);tkRanke(q=>[x+v*(1.3-q*.9)+Math.sin(q*5+i)*4,y+4-q*h],1300,{br:6-Math.abs(i-2)*.8,warten:i*20,hinten:i%2})}
    if(t.hp>0)hurt(t,Math.max(1,Math.round((u.st.mag*2.9+u.st.atk)*rnd(.95,1.05))),1,{heavy:1,crit:1,el:'natur'})}
  ulWelle(mx,my,'#c8ff7a',220,900);ulWucht(mx,my-20,16,900);ulTruemmer(mx,my-6,40,['#5a3a20','#8a6238','#8ad85a','#e8ffb0']);
  await sleep(900);
  // Stille: Blumen wachsen aus den Rissen
  const F=Array.from({length:70},(_,i)=>{const w=rnd(0,6.28),r=Math.sqrt(Math.random());return[mx+Math.cos(w)*r*150,my+4+Math.sin(w)*r*36,rnd(0,.35),rnd(2,3.6),i%3]}).sort((p,q)=>p[1]-q[1]);
  ulBild(1900,k=>{g.save();const al=1-ulK(k,.82,1);for(const[x,y,d,r,c]of F){const q=EASE.o(ulK(k,d,d+.18));if(q<=0)continue;g.globalAlpha=al;g.fillStyle='#4a9a3a';g.fillRect(x,y-r*q,1,r*1.6*q);for(let i=0;i<5;i++){const w=i*1.257;ulKreis(x+Math.cos(w)*r*.8*q,y-r*1.4*q+Math.sin(w)*r*.6*q,r*.6*q,['#ffffff','#ffe0ec','#e8f0ff'][c],al)}ulKreis(x,y-r*1.4*q,r*.42*q,'#ffd84a',al)}g.restore()},1);
  ulFedern('#d8f0a0',26,1900);
  for(const t of aliveEn())haPflanze(u,t);
  await sleep(1300);await uncastP(u);await sleep(250)};

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{
  Dornenstich:'Thorn Shot',Wurzelgriff:'Root Grip',Saatkorn:'Seed','Dornenhecke':'Thorn Hedge','Blättersturm':'Leaf Storm','Blütenmeer':'Sea of Blossoms','Tausend Wurzeln':'A Thousand Roots',Langsam:'Slow',Dornen:'Thorns',
  'Ein Pfeil aus Dornen durchbohrt einen Gegner.':'An arrow of thorns pierces one enemy.',
  'Wurzeln packen den Gegner. Er handelt 2 Runden lang als Letzter.':'Roots seize the enemy. For 2 rounds, it acts last.',
  'Pflanzt ein Saatkorn. Es platzt am Ende der nächsten Runde mit großer Kraft.':'Plants a seed. It bursts with great force at the end of the next round.',
  'Schützt die Gruppe 3 Runden lang mit Dornen. Wer angreift, verletzt sich.':'Shields the party with thorns for 3 rounds. Attackers get hurt.',
  'Scharfe Blätter treffen alle Gegner. Saatkörner platzen dabei sofort.':'Razor-sharp leaves hit all enemies. Any seeds burst at once.',
  'Blumen brechen unter allen Gegnern auf. Ihr Duft heilt die Gruppe etwas.':'Flowers burst open beneath all enemies. Their scent heals the party a little.'
});
