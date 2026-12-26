// Sunseal · Porträt von Rhovan, dem alten Werwolf vom Waldrand, im gezeichneten Anime-Stil
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach anime.js, vor start.js).
/* Vorbild ist seine Kampffigur (GB_BILD.rhovan in waechterbilder.js): silberne Mähne, Kerbe im Ohr, zwei Narben am Auge,
   Wurzelkranz mit Mondstein, Pfote im Brustfell, Mondzeichen auf der Schulter und der Speer.
   Am Hain ist sein Fell silbern. Bei den nächtlichen Angeboten davor (nachtwesen.js, noxwolf.js, vampir.js) steht er im Dunkeln:
   dunkles Fell, noch ohne Kranz, Zeichen und Speer. */
const RP_FELL={
  hain:{r:['#141a38','#2c365c','#5a6a96','#8c9cc4','#ccd8f0'],m:['#3a4674','#7c8ab4','#bcc8e4','#e4ecfa','#ffffff'],hell:'#a4b2d6',sch:'#e8eefc'},
  nacht:{r:['#0c0c18','#1c1c2c','#36364c','#585870','#8c8ca6'],m:['#14141f','#2c2c3e','#4c4c62','#74748c','#a8a8be'],hell:'#5e5e78',sch:'#9a9ab2'}};
// Vom ersten Treffen am Hain an zeigt er sich so, wie er wirklich aussieht
const rpHain=()=>waSt('rhovan')===1||!!S.flags.waKampf_rhovan||rwWartet()&&S.map===RW_ORT.map;
const rpHaar=f=>aHaar(...f,'#ffffff'),rpSpitz=t=>Math.min(1,.14+t*2.6)*Math.pow(1-t,.6);

// Alles, was sich beim Sprechen nicht bewegt: Speer, Schultern, Mähne, Kranz und Pranke
function rpKoerper(M,art){
  const{x,form,ink,lin}=M,P=RP_FELL[art],r=rpHaar(P.r),m=rpHaar(P.m),hain=art==='hain',W=rpSpitz;
  const S=(p,w,f=m,o={})=>M.lock(p,w,f,{n:9,iw:2,h:1,pr:W,...o});
  if(hain){
    form([[529,650],[533,150],[553,150],[557,650]],lin(529,0,557,0,[[0,'#b08a5c'],[.45,'#7a5a3c'],[1,'#3a2418']]));ink([[531,650],[533,150]],3.4,M.INK,1,()=>1);ink([[556,650],[553,150]],3.4,M.INK,1,()=>1);
    for(const[a,b]of[[538,230],[546,300],[539,380]])ink([[a,b],[a+2,b+30],[a-1,b+58]],2,'#2c1a10',.6);
    const F=[[543,8],[566,66],[562,104],[551,136],[535,136],[524,104],[520,66]];M.eck(F,lin(520,0,566,0,[[0,'#ffffff'],[.49,'#c8dcf4'],[.51,'#7c98c8'],[1,'#4a64a0']]));for(let i=0;i<F.length;i++)ink([F[i],F[(i+1)%F.length]],3.2,M.INK,1,()=>1);ink([[543,16],[543,128]],2,'#ffffff',.8,()=>1);
    aFeder(M,[[534,176],[506,214],[498,276]],'#4c8a5c',26);aFeder(M,[[552,178],[582,212],[594,268]],'#c2cce4',26);
    const L=[[528,136],[558,136],[559,192],[527,192]];M.eck(L,lin(528,0,558,0,[[0,'#94664c'],[1,'#3a2018']]));ink(L.concat([L[0]]),3,M.INK,1,()=>1);for(const b of[148,162,176])ink([[528,b+4],[558,b-3]],4,'#4c8a5c',1,()=>1)}
  // Schultern
  form([[30,660],[48,540],[104,452],[210,400],[330,390],[450,400],[552,456],[604,540],[622,660]],lin(60,420,600,640,[[0,r.hell],[.45,r.mittel],[1,r.dunkel]]));
  ink([[34,640],[48,540],[104,452],[210,400]],4.4);ink([[450,400],[552,456],[604,540],[618,640]],4.4);
  for(let z=0;z<5;z++)for(const s of[-1,1])for(let i=0;i<6;i++){const a=330+s*(286-i*38-(z%2)*18),b=474+z*34-i*15;S([[a-s*14,b-22],[a+s*2,b+14],[a+s*8,b+56]],42,{...r,h:[[0,r.mittel],[.5,aMix(r.mittel,r.hell,.5)],[1,r.hell]]},{n:6,iw:1.4})}
  // Mähne: lange Büschel, außen dunkel, innen hell
  for(let i=10;i>=0;i--)for(const s of[-1,1]){const t=i/10,a=330+s*(74+t*62),b=150+t*230,l=1-t*.3;S([[a-s*26,b-14],[a+s*22*l,b+4],[a+s*62*l,b+34],[a+s*(94*l+(i%2)*10),b+88]],58,{...m,h:[[0,r.mittel],[.45,m.dunkel],[1,m.mittel]]},{pr:t=>Math.min(1,.3+t*2)*Math.pow(1-t,.75)})}
  form([[190,250],[330,140],[470,250],[474,420],[420,520],[330,570],[240,520],[186,420]],m.dunkel);
  for(let z=0;z<4;z++)for(const s of[-1,1])for(let i=0;i<5;i++){const t=i/4,a=330+s*(136-t*104),b=250+z*54+t*74;S([[a-s*18,b-30],[a+s*8,b+16],[a+s*(24-t*14),b+62],[a+s*(16-t*14),b+100]],50,m)}
  // Brustfell
  for(let z=0;z<4;z++)for(let i=0;i<6;i++){const a=330+(i-2.5)*36+(z%2?12:-6),b=430+z*42-Math.abs(i-2.5)*7;S([[a,b-40],[a+(i-2.5)*2,b+6],[a+(i-2.5)*3,b+62]],50,m)}
  if(!hain)return;
  // Mondzeichen auf der Schulter
  for(const[a,b,c,d]of[[84,520,160,484],[82,554,172,512],[92,586,176,546]]){ink([[a,b],[(a+c)/2,(b+d)/2-7],[c,d]],15,'#6a9cf0',.45);ink([[a,b],[(a+c)/2,(b+d)/2-7],[c,d]],8,'#dcebff',1)}
  // Pfote, das Zeichen der Hainwächter
  for(const[a,b,c,d]of[[330,583,21,15],[298,562,8,11],[319,548,8,12],[342,548,8,12],[363,562,8,11]]){x.beginPath();x.ellipse(a,b,c,d,0,0,7);x.fillStyle='#26356c';x.fill()}
  // Wurzelkranz mit Blättern und Mondstein
  const K=[[196,424],[236,470],[288,498],[330,506],[374,498],[424,468],[464,420]],wu=[[0,'#c89a62'],[.5,'#8a6038'],[1,'#4a2c18']];
  for(const[k,w]of[[0,19],[1,14]]){const Q=K.map(([a,b],i)=>[a,b+(k?(i%2?9:-6):(i%2?-5:7))]);ink(Q,w+5,M.INK,1,()=>1);ink(Q,w,k?'#a87a48':'#7a5230',1,()=>1);ink(Q.map(([a,b])=>[a,b-3]),2.6,'#e0b880',.75,()=>1);ink(Q.map(([a,b])=>[a,b+4]),2.4,'#3a2010',.7,()=>1)}
  const blatt=(a,b,w,l)=>{const c=Math.cos(w),d=Math.sin(w),p=(u,v)=>[a+c*u-d*v,b+d*u+c*v],B=[p(0,0),p(l*.35,-l*.27),p(l*.75,-l*.2),p(l,0),p(l*.7,l*.22),p(l*.3,l*.25)];form(B,lin(...p(0,-l*.3),...p(l,l*.3),[[0,'#a8dc94'],[.5,'#4f9660'],[1,'#22543c']]));ink(B.concat([B[0]]),2.6);ink([p(2,0),p(l*.5,-1),p(l*.9,0)],2,'#d8f4b8',.8)};
  for(const[a,b,w,l]of[[208,440,2.5,36],[222,460,1.5,38],[262,488,2.1,34],[284,498,1.2,36],[378,498,1.9,36],[402,484,.9,36],[436,460,1.6,38],[452,440,.5,36]])blatt(a,b,w,l);
  aStein(M,330,512,18,'#a8ccff');ink([[318,502],[330,496],[342,502]],2.4,'#ffffff',.8);
  // Pranke am Speer
  const pr=[[504,470],[520,446],[556,442],[588,456],[600,500],[584,540],[540,552],[508,530]];form(pr,lin(504,440,600,550,[[0,r.hell],[.5,r.mittel],[1,r.dunkel]]));ink(pr.concat([pr[0]]),3.8);
  for(let i=0;i<4;i++){const b=460+i*22,F=[[572,b-10],[536,b-13],[508,b-7],[502,b+4],[516,b+11],[552,b+11],[576,b+9]];form(F,lin(0,b-12,0,b+12,[[0,r.spitze],[.5,r.hell],[1,r.mittel]]));ink(F,2.8);const C=[[512,b-6],[494,b-3],[480,b+10],[498,b+9],[511,b+6]];form(C,lin(480,b,512,b,[[0,'#ffffff'],[1,'#c8b890']]));ink(C.concat([C[0]]),2.4)}
}

// Der Kopf ohne Augen und Maul, je Ohrenstellung und mit oder ohne Kinnbart (offenes Maul) einmal gezeichnet
function rpKopf(M,art,oh,talk){
  const{x,form,ink,lin,rad,rnd}=M,P=RP_FELL[art],q=rpHaar(P.r),m=rpHaar(P.m),W=rpSpitz;M.keim(777);
  const S=(p,w,f=q,o={})=>M.lock(p,w,f,{n:6,iw:1.9,h:1,pr:W,...o});
  // Ohren, das linke mit Kerbe
  for(const s of[-1,1]){const p=(a,b)=>[330+s*(a+oh*(200-b)*.3),b+oh*(200-b)*.25],O=s<0?[p(44,196),p(58,128),p(100,44),p(124,8),p(134,44),p(114,66),p(140,84),p(148,146),p(138,218)]:[p(44,196),p(58,128),p(100,44),p(128,2),p(142,62),p(150,140),p(138,218)];
    M.eck(M.cr(O,8),lin(...p(60,50),...p(150,190),[[0,q.hell],[1,q.dunkel]]));form([p(70,184),p(86,120),p(114,s<0?72:48),p(130,122),p(122,204)],lin(...p(110,60),...p(90,200),[[0,'#a8707e'],[1,'#3a2234']]));ink(O,4.4);
    for(const[a,b,c,d]of[[62,200,92,108],[82,210,108,122],[108,216,122,132]])S([p(a,b),p((a+c)/2-4,(b+d)/2),p(c,d)],25,m);S([p(136,214),p(146,150),p(138,96)],22);S([p(42,200),p(54,146),p(80,90)],22)}
  // Backenbart in drei Stufen, nach unten länger
  for(const k of[0,1,2])for(const s of[-1,1])for(let i=0;i<7;i++){const t=i/6,a=-.4+t*1.45,R=[1.04,.88,.7][k],cx=330+s*Math.cos(a)*98*R,cy=304+Math.sin(a)*112*R+k*6,l=1+t*.45;S([[cx,cy],[cx+s*Math.cos(a+.25)*46*l,cy+Math.sin(a+.25)*42*l+8],[cx+s*Math.cos(a+.5)*(92-k*18)*l,cy+Math.sin(a+.5)*(86-k*10)*l+18]],k===2?34:46,k?m:{...m,h:[[0,q.mittel],[1,m.mittel]]},{n:7})}
  // Kinnbart
  if(!talk)for(const[a,b,c]of[[-34,0,-12],[34,0,12],[-14,14,-5],[16,12,6],[0,20,0]])S([[330+a,404+b*.4],[330+a+c*.4,440+b],[330+a*.5+c,486+b]],34,m);
  // Kopf: breite Stirn, schwere Schnauze
  const K=[[218,264],[230,204],[274,162],[330,150],[386,162],[430,204],[442,264],[428,312],[402,350],[392,404],[364,432],[330,440],[296,432],[268,404],[258,350],[232,312]];form(K,lin(250,160,410,430,[[0,q.hell],[.5,q.mittel],[1,q.dunkel]]));
  for(const s of[-1,1])form([[330+s*40,330],[330+s*78,322],[330+s*102,298],[330+s*92,346],[330+s*66,390],[330+s*44,376]],aRgb(P.sch,.4));
  M.clip(K,()=>{for(let i=0;i<620;i++){const a=214+rnd()*232,b=150+rnd()*260;if(Math.abs(a-330)<34&&b>330)continue;const d=Math.atan2(b-376,a-330),l=10+rnd()*17,h=rnd();ink([[a,b],[a+Math.cos(d)*l*.6+rnd()*3,b+Math.sin(d)*l*.6],[a+Math.cos(d)*l,b+Math.sin(d)*l]],2.6,h>.58?q.spitze:h>.3?q.hell:q.tief,.42,M.spitz)}});
  ink([[232,312],[218,264],[230,204]],3,M.INK,.6);ink([[428,312],[442,264],[430,204]],3,M.INK,.6);
  // Stirnmähne
  for(const[a,b,c,d,w]of[[258,212,226,150,38],[402,212,434,150,38],[282,204,254,120,42],[378,204,406,120,42],[308,212,290,108,42],[352,212,370,108,42],[330,218,332,100,46],[296,238,280,176,28],[364,238,380,176,28],[318,246,312,180,26],[342,246,348,180,26]])S([[a,b],[(a+c)/2+(a-330)*.12,(b+d)/2],[c,d]],w,m,{n:9,iw:1.7});
  // Schnauze
  form([[290,306],[308,262],[330,252],[352,262],[370,306],[386,352],[396,396],[370,428],[330,436],[290,428],[264,396],[274,352]],lin(270,270,394,430,[[0,P.sch],[.45,P.hell],[1,q.mittel]]));
  form([[312,266],[330,256],[348,266],[353,330],[330,344],[307,330]],aRgb(q.tief,.34));ink([[291,310],[276,352],[264,392]],3.2,M.INK,.8);ink([[369,310],[384,352],[396,392]],3.2,M.INK,.8);
  for(let i=0;i<90;i++){const s=i%2?1:-1,a=330+s*(12+rnd()*42),b=288+rnd()*98;ink([[a,b],[a+s*5,b+9],[a+s*11,b+15]],2.2,rnd()>.4?'#ffffff':q.tief,.4,M.spitz)}}
// Falten, Maul, Nase und Augen: alles, was sich bewegt
function rpMiene(M,art,G){
  const{x,form,ink,lin,rad,rnd}=M,P=RP_FELL[art],q=rpHaar(P.r),m=rpHaar(P.m),W=rpSpitz,A=G.auf,Y=b=>404+(b-404)*Math.min(1,.25+A*.75);M.keim(99);
  const S=(p,w,f=q,o={})=>M.lock(p,w,f,{n:6,iw:1.9,h:1,pr:W,...o});
  for(const s of[-1,1])for(const k of[0,1,2])ink([[330+s*(20+k*4),306-k*15],[330+s*(33+k*4),310-k*14],[330+s*(41+k*3),320-k*13]],2.2+1.4*G.w,M.INK,.4+.38*G.w);
  // Maul mit Fängen
  const my=400-13*G.f+17*G.t,zahn=(a,b,l,w=8)=>{const Z=[[a-w,b],[a+w,b],[a+w*.2,b+l]];M.eck(Z,lin(0,b,0,b+l,[[0,'#fffdf2'],[1,'#e4d8b8']]));ink([[a-w,b],[a+w*.2,b+l],[a+w,b]],2,M.INK,.9,()=>1)};
  if(A>.12){for(const[a,c]of[[-30,-10],[30,10],[0,0]])S([[330+a,Y(446)],[330+a+c*.4,Y(474)],[330+a*.5+c,Y(480)+32]],34,m);
    form([[280,406],[330,402],[380,406],[366,Y(452)],[330,Y(466)],[294,Y(452)]],'#4a1420');form([[304,Y(440)],[330,Y(428)],[356,Y(440)],[330,Y(460)]],'#e07a86');
    form([[284,Y(440)],[304,Y(456)],[330,Y(461)],[356,Y(456)],[376,Y(440)],[362,Y(478)],[330,Y(488)],[298,Y(478)]],q.hell);ink([[282,Y(436)],[298,Y(474)],[330,Y(488)],[362,Y(474)],[378,Y(436)]],3.2);
    for(const s of[-1,1]){zahn(330+s*38,407,30*Math.min(1,.3+A));zahn(330+s*20,408,13*A,5);if(A>.6)zahn(330+s*28,Y(455),-20*A,6)}}
  ink([[330,384],[330,406]],3.4);ink([[258,my],[290,416],[330,406],[370,416],[402,my]],4.2);
  if(A<=.12)for(const s of[-1,1])zahn(330+s*46,412-2*G.w,17+12*G.w,6+2*G.w);
  // Nase
  const N=[[298,346],[314,333],[330,331],[346,333],[362,346],[353,369],[330,385],[307,369]];form(N,lin(298,332,360,382,[[0,'#585872'],[.45,'#1e1c2c'],[1,'#06050a']]));ink(N.concat([N[0]]),3);ink([[309,345],[325,339],[341,340]],5,'#d8def4',.85);for(const s of[-1,1])ink([[330+s*19,357],[330+s*13,366],[330+s*19,371]],4,'#000',.9);
  // Augen: schmal und müde unter schweren Brauen
  for(const s of[-1,1]){const p=(a,b)=>[330+s*a,b],k=1+7*G.w-9*G.t-3*G.f,Zu=Math.max(G.zu,G.lach),z=(b,u)=>aZw(b,u,Zu*.94);if(Zu>.93)ink([p(36,293),p(60,299),p(90,279)],6.6,'#06050a');
    else{const zu=3+3*G.w+2*G.e+2*G.t,E=[p(36,292+k*.5),p(48,z(275+k*.5+zu,294)),p(68,z(265+zu,292)),p(90,z(268-k*.3,280)),p(82,286),p(58,297-4*G.f)];form([p(26,300+k),p(44,z(268+k*.6,288)),p(70,z(255,284)),p(102,z(262-k*.4,274)),p(86,293),p(56,305)],'#08060c');form(E,rad(...p(64,282),28,[[0,'#fff8c0'],[.35,'#ffd23c'],[.8,'#e08c12'],[1,'#8a4a08']]));
      M.clip(E,()=>{const a=330+s*65+G.bx*.8,b=282+G.by*.7;for(let i=0;i<26;i++){const w=i/26*6.283;ink([[a+Math.cos(w)*8,b+Math.sin(w)*8],[a+Math.cos(w)*19,b+Math.sin(w)*19]],1.6,i%2?'#fff0a0':'#a8560c',.5,()=>1)}x.beginPath();x.ellipse(a,b,6.4,8.6,0,0,7);x.fillStyle='#0a0710';x.fill();form([p(30,262),p(104,250),p(94,z(270+zu,284)),p(66,z(269+zu,296)),p(44,z(281+zu,298))],'rgba(20,14,40,.5)');x.fillStyle='#fff';x.beginPath();x.ellipse(a-5,b-3,3.6,4.2,0,0,7);x.fill();x.beginPath();x.arc(a+5,b+6,1.9,0,7);x.fill()})}
    ink([p(44,310),p(62,312),p(82,302)],2.2,M.INK,.45);// Tränensack
    S([p(22,280+k*1.7-G.br*5),p(54,250+k*.8-G.br*7),p(112,228-k-G.br*5)],24,m,{n:4,pr:t=>Math.min(1,.35+t*2)*(1-t*.75)})}
  // zwei alte Narben am linken Auge
  for(const Q of[[[246,224],[258,250],[262,262]],[[272,304],[280,328],[278,352]],[[226,250],[238,270],[242,282]],[[252,308],[262,330],[262,346]]]){ink(Q,7.5,'#6a3a4c',.9);ink(Q,3.4,'#f4ccd0',.95)}
  for(const s of[-1,1])for(let i=0;i<3;i++)ink([[330+s*46,392+i*8],[330+s*102,386+i*14],[330+s*146,396+i*20]],1.8,'#f0f2ff',.55,M.spitz);
}

const RP_KOERPER={},RP_KOPF=new Map();
AN_TIER.rhovan=(M,o,G)=>{
  const x=M.x,art=o.rp||'hain',oh=aOhr(G),auf=G.auf>.12?1:0;let k=RP_KOERPER[art];const klein=fn=>{x.save();x.translate(330,14);x.scale(.94,.94);x.translate(-330,0);fn();x.restore()};
  if(!k){k=RP_KOERPER[art]=document.createElement('canvas');k.width=x.canvas.width;k.height=x.canvas.height;rpKoerper(animeWerk(k,1),art)}
  aLegen(M,k);x.save();aHaltung(M,G,330,470);
  aLegen(M,aLage(RP_KOPF,art+oh+auf,x,K=>{K.x.translate(330,14);K.x.scale(.94,.94);K.x.translate(-330,0);rpKopf(K,art,oh,auf)}),1);klein(()=>rpMiene(M,art,G));x.restore()};

// Der „Werwolf“ der Angebote ist derselbe, nur kennt Kael seinen Namen noch nicht
{const alt=portraitLook;portraitLook=function(name){
  if(!S||name!=='Rhovan'&&name!=='Werwolf')return alt(name);
  return{o:{...LK.rhovan,fid:'rhovan',rp:rpHain()?'hain':'nacht'}}}}
