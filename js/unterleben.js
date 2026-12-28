// Sunseal · Leben in der Unterstadt: fünf Häuser von innen, neue Bewohner, Alltag auf der Gasse, der Kahn auf dem Kanal
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach stadtplatz.js, vor suppenabend.js und licht.js).
// Hier steht, wie es dort aussieht und wer dort lebt. Der Suppenabend und die fünf Gefallen stehen in js/suppenabend.js, das Licht der Häuser in js/licht.js.
/* ulLage() sagt, wie es gerade um die Unterstadt steht:
     vorher  vor dem Kapitel: Die Leute verschwinden, wenn eine Rüstung kommt
     tag     Kael verteilt Brot (und der Morgen nach dem Suppenabend)      abend  Suppenabend
     nacht   Nacht der Fackeln      leer  alle sind fort (Domplatz, Morgen danach)
     danach  nach dem Kapitel, neue Leute in den Häusern      brand  nach dem Kapitel, abgebrannt */

/* ---------- Karten ---------- */
// Ł Lehmwand, ł abgetretene Dielen, Ŋ Steinfliesen
// Drei Reihen Mauer darüber und zwei darunter, damit die kleine Stube mitten im Bild sitzt (UL_OBEN)
const UL_OBEN=3,UL_RAUM=c=>[...Array(UL_OBEN+1).fill('Ł'.repeat(12)),...Array(8).fill('Ł'+c.repeat(10)+'Ł'),'ŁŁŁŁŁ'+c+'ŁŁŁŁŁŁ',...Array(2).fill('Ł'.repeat(12))];
// Haus, Türfeld auf der Gasse, Bodenkachel
const UL_HAUS={ustrine:['Trines Stube',2,3,'ł'],uskuno:['Kunos Haus',9,8,'ł'],usjule:['Waschküche',19,8,'Ŋ'],usrosine:['Rosines Backstube',18,3,'Ŋ'],usdorte:['Dortes Stube',25,3,'ł']};
for(const k in UL_HAUS){const[name,x,y,c]=UL_HAUS[k];MAPS[k]={name,bg:'unterstadt',lv:12,rows:UL_RAUM(c),exits:[{x:5,y:9+UL_OBEN,to:'unterstadt',tx:x,ty:y+1}]};SOLL_LV[k]=12}
SOLID.add('Ł');
// Beim Suppenabend leuchten auch der Topf, die Kerzen auf den Tischen und die offenen Türen
Object.assign(US_LICHT,{kochkessel:[76,.95,8,4],tvtisch:[52,.8,16,-2],ultuer:[30,.6,8,14]});
{
  const R=k=>k.map(lsC),di=R(['#8c6c4a','#967654','#80613f','#a0805c']),df=lsC('#4e3826'),fl=lsC('#6a4e34');
  lsArt('uldielen',1,(x,y)=>{const j=Math.floor(y/6),xx=x+(j%3)*11,i=Math.floor(xx/34);if(y-j*6===5||xx-i*34===33)return df;if(lsRausch(x,y,13,841)>.76)return fl;return lsHell(di[lsRnd(i,j,842)*4|0],.92+lsRausch(x*.25,y*3,4,843)*.15)});
  const fi=R(['#8a857e','#96918a','#7c7770','#a09a90']),ff=lsC('#56504a'),fn=lsC('#66707a');
  lsArt('ulfliesen',1,(x,y)=>{const j=Math.floor(y/8),xx=x+(j&1)*5,i=Math.floor(xx/10);if(y-j*8===7||xx-i*10===9)return ff;return lsRausch(x,y,18,851)>.74?fn:lsHell(fi[lsRnd(i,j,852)*4|0],.95+.08*lsRnd(x,y,853))});
  const pu=R(['#c4b08c','#b8a47e','#ccb996']),lo=lsC('#8c6c4a'),ba=lsC('#543a26'),bh=lsC('#7c5a3a');
  lsArt('ulwand',9,(x,y)=>lsHell(lsC('#3a2a1e'),.9+.2*lsRausch(x,y,8,861)),
    {hoch:13,ruhig:1,wand:(x,y,t,h)=>x%24<2?(x%24===0?bh:ba):t<2?bh:lsRausch(x,t*2,9,862)>.72?lo:lsHell(pu[lsRnd(x>>1,t,863)*3|0],1.02-.26*t/h),lippe:'#94704a'});
  Object.assign(LS_BODEN,{Ł:'ulwand',ł:'uldielen',Ŋ:'ulfliesen'});
}
{const alt=paint,F={Ł:'#3a2a1e',ł:'#8c6c4a',Ŋ:'#8a857e'};paint=function(t,ch,v){if(!F[ch])return alt(t,ch,v);t.fillStyle=F[ch];t.fillRect(0,0,16,16)}}

/* ---------- Lage ---------- */
function ulLage(){
  if(!auFrei())return'';const f=S.flags,n=auN();
  if(f.auEnde)return f.auKorn===3?'brand':'danach';
  return n<2?'vorher':n===2&&f.auAb===1?'abend':n<4?'tag':n===5||n===6?'nacht':'leer'}
// Hat Kael diesen Gefallen getan? 1 Trine, 2 Kuno, 3 Jule, 4 Bartel, 5 Rosine
const ulHat=n=>()=>!!S&&S.flags['auG'+n]===9;

/* ---------- Einrichtung ---------- */
const ulGlut=(R,x,y,s)=>{const u=Math.floor(now/120+x)%3;R(x,y-u,s,3+u,'#ff7a28');R(x+1,y+1-u,Math.max(1,s-2),2+u,'#ffc850')};
const ulTeller=(R,x,y,voll)=>{R(x,y,7,4,'#1a1020');R(x+1,y,5,3,'#d8d4cc');R(x+1,y,5,1,'#f8f4ec');if(voll)R(x+2,y+1,3,1,'#c08a48')};
const ulOfen=an=>(R,x,y)=>{// gemauerter Ofen, drei Felder breit
  R(x-1,y-22,50,38,'#1a1020');R(x,y-21,48,36,'#a88c74');for(let j=0;j<6;j++)for(let i=0;i<5;i++)R(x+1+i*10-(j&1)*4+(i?0:(j&1)*4),y-20+j*6,8,5,(i+j)%3?'#b89a80':'#9a7c64');
  R(x,y-21,48,2,'#d0b498');R(x+13,y-8,22,17,'#1a1020');R(x+15,y-10,18,3,'#1a1020');R(x+14,y-7,20,15,an?'#4a1c10':'#1c1418');
  if(an){R(x+16,y+4,16,3,'#ff8a30');for(const a of[17,22,27])ulGlut(R,x+a,y,4)}else{R(x+17,y+4,14,3,'#4a4246');R(x+20,y+3,8,1,'#5e565a')}
  R(x+4,y+10,40,2,'#7c6250');R(x+30,y-32,11,12,'#1a1020');R(x+31,y-32,9,11,'#94785f')};
Object.assign(ORT_BILD,{
  // Haustür, die offen steht: warmes Licht fällt auf die Gasse
  ultuer(R,x,y,e){if(!e.offen)return;hsSchein(x+8,y+10,17,'#ffc860',.16);R(x+3,y+1,10,15,'#1a1020');R(x+4,y+2,8,14,'#e8a850');R(x+5,y+4,6,12,'#ffd890');R(x+12,y+2,4,15,'#1a1020');R(x+13,y+3,2,13,'#7e5a38')},
  ulofen:ulOfen(0),ulofenan:ulOfen(1),
  // kleiner Herd, ein Feld
  ulherd(R,x,y,e){R(x,y-6,16,22,'#1a1020');R(x+1,y-5,14,20,'#4c4a56');R(x+1,y-5,14,2,'#74727e');R(x+3,y+4,10,7,'#1a1020');if(e.an)ulGlut(R,x+6,y+7,4);R(x+4,y-11,8,6,'#1a1020');R(x+5,y-10,6,4,'#8a6a4a');R(x+11,y-26,4,20,'#1a1020');R(x+12,y-26,2,20,'#5c5a66')},
  // Ofenbank mit gefalteter Decke, zwei Felder
  ulbank(R,x,y,e){R(x,y+3,32,12,'#1a1020');R(x+1,y+3,30,5,'#a07850');R(x+1,y+3,30,1,'#cca274');R(x+3,y+8,3,7,'#64462c');R(x+26,y+8,3,7,'#64462c');
    if(e.schlaf){R(x+1,y-3,30,8,'#1a1020');R(x+2,y-2,28,6,'#9a4a3a');for(let i=0;i<4;i++)R(x+8+i*6,y-2,2,6,'#c87a50');R(x+2,y-3,6,5,'#f0e8dc')}else{R(x+18,y-2,11,6,'#1a1020');R(x+19,y-1,9,4,'#9a4a3a');R(x+19,y,9,1,'#c87a50')}},
  // Bett, ein Feld breit, zwei tief (gezeichnet vom unteren Feld aus)
  ulbett(R,x,y,e){R(x,y-15,16,31,'#1a1020');R(x+1,y-14,14,29,'#7e5c3c');R(x+2,y-12,12,9,'#ece4d6');R(x+2,y-4,12,17,e.c||'#6a7a94');R(x+2,y-4,12,2,'#f0e8dc');R(x+7,y-1,2,13,'rgba(255,255,255,.16)')},
  ulkinderbett(R,x,y,e){R(x+1,y,14,15,'#1a1020');R(x+2,y+1,12,13,'#8a6846');R(x+3,y+2,10,4,'#f0e8dc');R(x+3,y+6,10,7,['#c87a50','#6a8a6a','#7a7ab0'][e.v||0]);R(x+3,y+6,10,1,'#ffffff')},
  // Tisch, zwei Felder. v: 0 fünf Teller, 1 Papier und Tinte, 2 leer, 3 halbes Brot, 4 Äpfel
  ultisch(R,x,y,e){R(x-1,y+13,34,3,'rgba(0,0,0,.35)');for(const a of[2,26]){R(x+a,y+7,5,9,'#1a1020');R(x+a+1,y+7,3,8,'#5e4630')}R(x-1,y-2,34,12,'#1a1020');R(x,y-1,32,8,'#a48058');R(x,y-1,32,1,'#d0aa7c');R(x,y+3,32,1,'#8a6844');R(x,y+7,32,2,'#6a4e34');
    if(e.v===0)[[2,0],[12,-1],[22,0],[7,4],[17,4]].forEach(([a,b],i)=>ulTeller(R,x+a,y+b,e.voll?1:i<2&&e.satt));
    else if(e.v===1){R(x+7,y-1,12,8,'#1a1020');R(x+8,y,10,6,'#f4ecd8');for(let i=0;i<(e.fertig?3:1);i++)R(x+9,y+1+i*2,7,1,'#5a5a7a');R(x+22,y-3,5,6,'#1a1020');R(x+23,y-2,3,4,'#2a3a6a');R(x+25,y-9,1,7,'#f0f0f4')}
    else if(e.v===3){R(x+11,y-3,10,7,'#1a1020');R(x+12,y-2,8,5,'#b87a40');R(x+12,y-2,8,1,'#e0a868');R(x+18,y-2,2,5,'#f0dcb4')}
    else if(e.v===4){R(x+6,y+1,20,5,'#1a1020');R(x+7,y+2,18,3,'#8a6846');for(let i=0;i<4;i++){R(x+8+i*4,y-2+(i&1),4,4,'#1a1020');R(x+9+i*4,y-1+(i&1),2,2,'#d84c3c')}}},
  ulhocker(R,x,y,e){R(x+2,y+6,12,9,'#1a1020');R(x+3,y+6,10,3,'#a07850');R(x+3,y+6,10,1,'#cca274');R(x+4,y+9,2,5,'#64462c');R(x+10,y+9,2,5,'#64462c');if(e.hut){R(x+2,y+2,12,4,'#1a1020');R(x+3,y+3,10,2,'#3e3a34');R(x+4,y-2,8,6,'#1a1020');R(x+5,y-1,6,4,'#54504a');R(x+5,y+2,6,1,'#a89a7a')}},
  ulleiter(R,x,y){for(const a of[2,11]){R(x+a,y-26,3,41,'#1a1020');R(x+a+1,y-26,1,40,'#a87c50')}for(let i=0;i<7;i++){R(x+3,y-22+i*5.5,10,2,'#1a1020');R(x+4,y-22+i*5.5,8,1,'#c89a62')}},
  uleimer(R,x,y,e){R(x+4,y+6,9,9,'#1a1020');R(x+5,y+7,7,7,'#7a7e8a');R(x+5,y+7,7,2,'#7aa0c0');if(e.tropf){const k=now/900%1;R(x+8,Math.round(y-22+k*28),1,3,'#a8d0f0')}},
  // Waschzuber mit Schaum und Dampf, zwei Felder
  ulzuber(R,x,y,e){R(x,y,32,15,'#1a1020');R(x+1,y+1,30,13,'#8a6440');for(let i=0;i<6;i++)R(x+2+i*5,y+2,1,11,'#64462c');R(x+1,y+5,30,1,'#5c5e6a');R(x+1,y+11,30,1,'#5c5e6a');R(x+2,y-1,28,5,'#1a1020');R(x+3,y,26,3,'#a8c4d4');if(e.leer)return;
    for(let i=0;i<7;i++){const h=2+((i*5+(now/600|0))%3);R(x+4+i*3.6,y-h+1,4,h+1,'#ffffff')}for(let i=0;i<3;i++){const k=(now/2400+i/3)%1;g.globalAlpha=.35*(1-k);R(Math.round(x+7+i*8+Math.sin(k*5)*2),Math.round(y-3-k*17),3,3,'#e8eef4')}g.globalAlpha=1},
  ulkorb(R,x,y,e){R(x+1,y+5,14,10,'#1a1020');R(x+2,y+6,12,8,'#b08a54');for(let i=0;i<3;i++)R(x+2,y+7+i*3,12,1,'#8a6838');if(!e.leer){R(x+2,y+1,12,6,'#1a1020');R(x+3,y+2,10,4,'#f4f0e8');R(x+8,y+2,5,4,'#a83a3a');R(x+3,y+2,4,1,'#ffffff')}},
  // leeres Regal, drei Felder
  ulregal(R,x,y,e){R(x-1,y-14,50,28,'#1a1020');R(x,y-13,48,26,'#5e4630');for(const b of[-4,5])R(x,y+b,48,2,'#a07850');if(e.voll)for(let i=0;i<8;i++)for(const b of[-8,1]){R(x+2+i*6,y+b,5,4,'#1a1020');R(x+2+i*6,y+b,5,3,i%3?'#c88c48':'#d8a460')}else{R(x+5,y-7,4,3,'#8a7a6a');R(x+33,y+2,5,3,'#8a7a6a')}},
  ultrog(R,x,y,e){R(x,y+1,32,14,'#1a1020');R(x+1,y+2,30,6,'#a07850');R(x+3,y+3,26,4,e.voll?'#f0e4cc':'#5e4630');R(x+1,y+8,30,2,'#7e5a38');R(x+4,y+10,3,5,'#64462c');R(x+25,y+10,3,5,'#64462c')},
  ulkisteteller(R,x,y,e){R(x-1,y+3,18,12,'#1a1020');R(x,y+4,16,10,'#a87a46');R(x,y+4,16,1,'#cc9c62');R(x+1,y+8,14,1,'#7e5630');for(let i=0;i<(e.n||4);i++)R(x+1+(i%3)*5,y-1+(i/3|0)*3,5,3,'#1a1020'),R(x+1+(i%3)*5,y-1+(i/3|0)*3,4,2,'#f0ece4')},
  // Himmel und Hölle, mit Kreide gemalt
  ulkreide(R,x,y){g.globalAlpha=.62;for(const[a,b]of[[4,10],[4,3],[-1,-4],[9,-4],[4,-11]]){R(x+a,y+b,9,1,'#f0ece0');R(x+a,y+b+6,9,1,'#f0ece0');R(x+a,y+b,1,7,'#f0ece0');R(x+a+8,y+b,1,7,'#f0ece0')}R(x+7,y-15,3,1,'#f0d060');g.globalAlpha=1;R(x+7,y+5,3,2,'#6a6a72')},
  ulleier(R,x,y){R(x,y+6,16,9,'#1a1020');R(x+1,y+7,14,7,'#7e5a38');R(x+1,y-1,15,8,'#1a1020');R(x+2,y,12,6,'#b8743a');R(x+2,y,12,1,'#e8a868');R(x+5,y+2,6,2,'#1a1020');R(x+13,y-2,2,3,'#d8d8e0');R(x+4,y-2,1,2,'#f0ece0');R(x+7,y-2,1,2,'#f0ece0')},
  ulseil(R,x,y){for(const a of[0,14]){R(x+a,y-8,2,24,'#1a1020');R(x+a,y-8,1,23,'#8a5c34')}R(x+1,y-6,14,1,'#d8d0bc')},
  // Ruß auf dem Boden eines ausgebrannten Hauses (10 Felder breit, 8 tief)
  ulruss(R,x,y){g.fillStyle='rgba(16,12,14,.62)';g.fillRect(x,y,160,128);for(let i=0;i<46;i++){const a=lsRnd(i,1,871)*150,b=lsRnd(i,2,871)*120;R(x+a,y+b,3+lsRnd(i,3,871)*9,2,i%3?'#1a1416':'#4a4042')}for(const[a,b,w]of[[8,30,60],[70,74,70],[30,98,44]]){R(x+a,y+b,w,5,'#0c0a0c');R(x+a+1,y+b+1,w-3,2,'#3a3032')}
    for(let i=0;i<9;i++)if((now/700+i*1.7)%5<2)R(x+lsRnd(i,4,871)*155,y+lsRnd(i,5,871)*122,1,1,'#ff8a40')}
});

/* ---------- Neue Gesichter ---------- */
{const rock=(c,t)=>({t:'robe',c,trim:t}),kit=c=>({t:'tunic',c});
Object.assign(LK,{
  bartel:{hair:'#d8d4cc',hs:'short',beard:'#d8d4cc',skin:'#dcb490',a:kit('#7a4a3a'),legs:'#3a322c',h:{t:'hut',c:'#5a3a5a'}},
  rosine:{hair:'#8a4a2a',hs:'long',fem:1,skin:'#f4d4b8',a:rock('#b89a78','#f0e8d8')},
  klaas:{hair:'#b8b4ac',hs:'short',beard:'#b8b4ac',skin:'#cc9c74',a:kit('#4a5c64'),legs:'#3a3a40',h:{t:'hut',c:'#3e4a54'}},
  berte:{hair:'#4a3022',hs:'long',fem:1,skin:'#dcaa80',a:rock('#5a6a4a','#c8c0a0'),w:{t:'korb'}},
  ilse:{hair:'#a8a098',hs:'long',fem:1,skin:'#e8c4a4',a:rock('#7a3a44','#d8c8b0')},
  pauline:{hair:'#c8a870',hs:'long',fem:1,skin:'#f0ccac',a:rock('#44607a','#d8d8c8')},
  gustl:{hair:'#b87838',hs:'short',skin:'#ecc098',a:kit('#8a7a4a'),legs:'#4a4234'},
  nele:{hair:'#2e2430',hs:'long',fem:1,skin:'#ecc8ac',a:rock('#8a5a7a','#e0d0d8')},
  wigand:{hair:'#5a4030',hs:'bald',beard:'#5a4030',skin:'#d8a880',a:kit('#6a4a34'),legs:'#3a2e28'},
  jorg:{hair:'#7a6a58',hs:'short',beard:'#7a6a58',skin:'#c8966c',a:kit('#84807a'),legs:'#4a4644'}
});
Object.assign(NF,{
  bartel:{f:'wirr',bart:'lang',auge:'klein',iris:'#6a7a9a',alt:2,hut:'schlapp',schal:'#c89a3a'},rosine:{f:'kranzzopf',auge:'rund',iris:'#7a5a3a',freck:1,schuerze:'#f4ece0'},
  klaas:{f:'kurz',bart:'voll',auge:'schmal',iris:'#5a7a8a',alt:2,hut:'filz'},berte:{f:'zoepfe',auge:'klar',iris:'#5a4a3a',schuerze:'#c8c0a8'},
  ilse:{f:'dutt',auge:'schmal',iris:'#6a6a5a',alt:1,schal:'#c8a878'},pauline:{f:'bob',auge:'klar',iris:'#5a7aa0',alt:1,schuerze:'#e8e0d0'},
  gustl:{f:'locken',auge:'rund',iris:'#6a8a5a',freck:1},nele:{f:'lockig',auge:'weich',iris:'#6a4a6a'},
  wigand:{f:'glatze',bart:'schnauz',auge:'klein',iris:'#5a4a3a',schuerze:'#7a5a3a'},jorg:{f:'stoppel',bart:'kurz',auge:'klar',iris:'#6a6a7a',breit:2}
})}
for(const k of['bartel','rosine','klaas','berte','ilse','pauline','gustl','nele','wigand','jorg']){if(!NF_HAAR[NF[k].f])NF[k].f=LK[k].fem?'mittel':'kurz';if(NF[k].hut&&!NF_HUT[NF[k].hut])NF[k].hut='filz';nfAnmelden(k);PORT[k[0].toUpperCase()+k.slice(1)]=k}

/* ---------- Bewohner auf der Gasse ---------- */
// u: was sie sagen, je mehr Brot Kael verteilt hat: [noch keins, ein oder zwei Häuser, alle, nach dem Suppenabend]. v: vor dem Kapitel
const UL_LEUTE=[
 {id:'ulklaas',x:12,y:7,look:'klaas',n:['Klaas',''],v:['Ihr sucht die Oberstadt. Die liegt oben. Darum heißt sie so.','You’re looking for the upper town. It’s up. That’s why they call it that.'],u:[
  ['Ich angle hier seit dreißig Jahren. Gefangen habe ich zwei Stiefel. Sie passen sogar zusammen.','I’ve been fishing here for thirty years. I’ve caught two boots. They even match.'],
  ['Brot, sagt Trine. Von {einem Ritter|einer Ritterin}, sagt Trine. Ich sage, Trine wird alt.','Bread, says Trine. From a knight, says Trine. I say Trine is getting old.'],
  ['Na gut. Es war Brot. Ich nehme alles zurück, außer das über Ritter.','All right. It was bread. I take it all back, except the part about knights.'],
  ['Ihr habt gestern falsch mitgesungen. Laut, aber falsch. Genau so gehört das.','You sang out of tune last night. Loud, but out of tune. That’s how it’s done.']]},
 {id:'ulberte',x:21,y:10,look:'berte',w:3,n:['Berte',''],u:[
  ['Vorsicht, nass. Der Brunnen oben hat neuerdings ein Schloss. Also nehme ich den Kanal und koche ihn zweimal.','Mind your feet, it’s wet. The well up top has a lock on it these days. So I take the canal and boil it twice.'],
  ['Trine hat gelacht. Ich habe vor Schreck den Eimer fallen lassen.','Trine laughed. It gave me such a fright I dropped the bucket.'],
  ['Wollt Ihr Wasser? Es ist gut. Also, es ist gekocht.','Would you like some water? It’s good. Well, it’s been boiled.'],
  ['Der große Kessel ist sauber. Wir haben ihn mit dem letzten Brot ausgewischt. Man lässt ja nichts übrig.','The big pot is clean. We wiped it out with the last of the bread. Waste not, want not.']]},
 {id:'ulilse',x:6,y:10,look:'ilse',n:['Ilse',''],u:[
  ['Das ist MEIN Topf. Ich habe ihn ihr vor neun Jahren geliehen. Geliehen!','That is MY pot. I lent it to her nine years ago. Lent it!'],
  ['Sagt Ihr es ihr! Auf {einen Ritter|eine Ritterin} muss sie hören.','You tell her! She has to listen to a knight.'],
  ['Wir haben uns geeinigt. Ich bekomme den Topf, sie den Deckel. Jetzt müssen wir immer zusammen kochen.','We’ve settled it. I get the pot, she gets the lid. Now we always have to cook together.'],
  ['Sie hat mir gestern den Deckel geliehen. Ich gebe ihn nicht zurück.','She lent me the lid last night. I’m not giving it back.']]},
 {id:'ulpauline',x:7,y:10,look:'pauline',n:['Pauline',''],u:[
  ['Neun Jahre! Dann ist er verjährt. Fragt den König.','Nine years! Then it’s mine by now. Ask the King.'],
  ['Es ist nicht einmal etwas drin in dem Topf. Darum geht es doch gar nicht.','There isn’t even anything in the pot. That’s hardly the point.'],
  ['Ohne Deckel dauert die Suppe doppelt so lange. Das wird sie schon noch merken.','Without a lid, soup takes twice as long. She’ll find that out soon enough.'],
  ['Ilse schnarcht wie ein Fuhrwerk. Ich weiß es, weil die Wand so dünn ist. Ich würde es vermissen.','Ilse snores like a hay cart. I know because the wall is so thin. I’d miss it.']]},
 {id:'ulgustl',x:23,y:19,look:'gustl',w:2,flott:1,n:['Gustl',''],u:[
  ['Ich habe nichts getan. Und wenn, dann war es Kuno.','I didn’t do anything. And if I did, it was Kuno.'],
  ['Seid Ihr stark? Kuno sagt, Ritter sind nur schwer.','Are you strong? Kuno says knights are only heavy.'],
  ['Ich will auch einmal so eine Rüstung. Zum Verkaufen.','I want armor like that someday. To sell.'],
  ['Ich habe mit Nele getanzt! Habt Ihr das gesehen? Sagt mir, dass es jemand gesehen hat.','I danced with Nele! Did you see? Tell me somebody saw.']]},
 {id:'ulnele',x:22,y:5,look:'nele',w:1,n:['Nele',''],u:[
  ['Ich nähe Fahnen für den Orden. Hundert goldene Sonnen im Monat. Der Faden ist teurer als ich.','I sew banners for the Order. A hundred golden suns a month. The thread costs more than I do.'],
  ['Euer Umhang ist am Saum offen. Haltet still. ...So. Kostet nichts, Ihr habt Trine Brot gebracht.','Your cloak is coming apart at the hem. Hold still. ...There. No charge, you brought Trine bread.'],
  ['Wenn ich sticke, denke ich mir bei jeder Sonne ein anderes Gesicht aus. Eine schielt. Die hängt jetzt über dem Altar.','I make up a different face for every sun I stitch. One of them squints. It’s hanging above the altar now.'],
  ['Gustl hat mir viermal auf den Fuß getreten und jedes Mal gestrahlt. Verratet ihm nicht, dass ich es gezählt habe.','Gustl stepped on my foot four times, beaming every time. Don’t tell him I was counting.']]},
 {id:'ulwigand',x:11,y:14,look:'wigand',w:1,n:['Wigand',''],u:[
  ['Schuster. Elf Paar kleine habe ich im Herbst noch gemacht. ...Sonst nichts. Wer geht hier schon weit.','Cobbler. I made eleven little pairs last autumn. ...Nothing else. Nobody here walks very far.'],
  ['Wo die Kinder sind? Auf dem Land. Bei einer Tante. Bei allen einer. Große Familie.','Where the children are? In the country. With an aunt. The same aunt, all of them. Big family.'],
  ['Eure Stiefel sind gut. Ordensleder, doppelt genäht. Damit kommt man weit. Man müsste nur wissen, wohin.','Good boots you’ve got. Order leather, double stitched. They’ll take you a long way. You’d only need to know where.'],
  ['Ich habe Euch heute früh die Sohle geflickt. Ihr habt so fest geschlafen, da wollte ich nicht wecken.','I mended your sole this morning. You were sleeping so soundly, I didn’t want to wake you.']]},
 {id:'uljorg',x:4,y:16,look:'jorg',w:1,n:['Jorg',''],u:[
  ['Maurer. Die Stadtmauer? Dicht. Völlig dicht. Da hinten braucht Ihr gar nicht erst hinzugehen.','Mason. The city wall? Solid. Completely solid. No need to go and look back there.'],
  ['Da war nie ein Loch. Und wenn da eins war, dann ist es zu.','There was never a hole. And if there was, it’s closed up.'],
  ['Ihr seid in Ordnung. Das mit der Mauer stimmt trotzdem. Dicht.','You’re all right. The wall is still solid, though. Completely.'],
  ['Wenn man ein Loch gut zumacht, sieht es keiner mehr. Wenn man es sehr gut macht, bekommt man es auch wieder auf. Nur so ein Gedanke.','If you close up a hole well, nobody will see it. If you do it very well, you can open it again, too. Just a thought.']]}
];
for(const s of UL_LEUTE)for(const[de,en]of[...s.u,...(s.v?[s.v]:[])])I18N_D[de]=en;
// Danach: Siedler aus der Oberstadt. In einer abgebrannten Gasse lebt niemand mehr
const UL_NEUE=[
 {id:'ulneu1',x:20,y:10,look:'siedler',w:2,n:['Siedler','Settler'],t:{2:[['Eine ganze Gasse, und alles frei. Der König hat ein Herz für die kleinen Leute.','A whole lane, and all of it empty. The King has a heart for ordinary folk.'],['Nachts höre ich manchmal jemanden Suppe rühren. Das ist sicher nur das Wasser.','Sometimes at night I hear someone stirring soup. I’m sure it’s only the water.']]}},
 {id:'ulneu2',x:12,y:8,look:'siedlerin',w:1,n:['Siedlerin','Settler Woman'],t:{2:[['Am Brunnen lag eine Angel. Und zwei Stiefel, sauber geputzt. Wer lässt denn so etwas zurück?','There was a fishing rod by the well. And two boots, polished clean. Who leaves a thing like that behind?'],['Alle Türen standen offen, als wir kamen. In einem Haus war die Suppe noch im Topf.','All the doors were standing open when we came. In one house the soup was still in the pot.']]}},
 {id:'ulneu3',x:6,y:18,look:'buerger',w:2,n:['Bürger','Townsman'],t:{2:[['Früher traute man sich hier nicht herunter. Schön ruhig ist es geworden.','People used to be afraid to come down here. It’s gotten nice and quiet.'],['Ich nehme das Eckhaus. Es hat so eine hübsche kleine Kinderstube.','I’m taking the corner house. It has such a pretty little nursery.']]}}
].filter(s=>LK[s.look]);
siedlerAnmelden(UL_NEUE);
// Vor dem Kapitel gehen alle ins Haus, sobald eine Rüstung näher kommt. Nur Klaas bleibt sitzen
const UL_SCHEU={};
function ulLeute(){
  const l=ulLage();
  if(l==='danach')return UL_NEUE;
  if(l==='tag')return UL_LEUTE;
  if(l!=='vorher')return[];
  return UL_LEUTE.filter(s=>{if(s.v)return true;const w=gangMap==='unterstadt'&&GANG[s.id]||s;if(mode==='walk'&&!busy&&Math.abs(w.x-S.x)+Math.abs(w.y-S.y)<=3)UL_SCHEU[s.id]=now+9000;return!(UL_SCHEU[s.id]>now)})}
{const alt=siedlerText;siedlerText=function(s){if(!s.u)return alt(s);
  if(ulLage()==='vorher')return[s.v||s.u[0]];const n=auZahl(AU_BROT);return[s.u[S.flags.auAb===2?3:n>3?2:n>0?1:0]]}}

/* ---------- Türen und Straßenbild ---------- */
// Alle Haustüren der Unterstadt: [x, y, Haus zum Betreten]
const UL_TUEREN=[[2,3,'ustrine'],[9,3],[18,3,'usrosine'],[25,3,'usdorte'],[4,8],[9,8,'uskuno'],[19,8,'usjule'],[23,8],[6,16]];
// Warum das Haus gerade zu ist ('' = Kael darf hinein)
function ulZu(h){
  const f=S.flags,l=ulLage();
  if(l==='danach'||l==='brand')return'';
  if(l==='nacht')return h==='usrosine'&&f.auG5===9?'':'Der Riegel liegt vor. Drinnen hält jemand den Atem an.';
  if(l==='leer')return'Die Tür ist zu. Drinnen rührt sich nichts.';
  if(l==='abend')return h==='usdorte'?'Drinnen ist es dunkel. Dorte steht draußen am Topf.':'';
  if(l==='tag'){
    if(h==='usdorte')return f.auAb===2?'':'Dortes Tür. An der Klinke hängt ein Zettel: „Bin am Stand.“';
    if({ustrine:f.auB1,uskuno:f.auB2,usjule:f.auB3,usrosine:auZahl(AU_BROT)>0}[h])return''}
  return'Drinnen wird ein Riegel vorgeschoben. Ganz leise, aber man hört ihn.'}
async function ulTuer(h,x){
  if(!h){const l=ulLage();
    if(x===23&&(l==='tag'||l==='abend'))return Nar('Eine kleine Stube mit elf Strohsäcken. Jeder ist ordentlich gemacht. Keiner sagt, für wen.');
    return Nar(l==='abend'?'Die Tür steht offen. Im Flur hängt eine Jacke, dreimal geflickt.':l==='danach'?'An der Tür klebt ein Zettel mit dem Siegel des Königs: „Zu vergeben.“':l==='brand'?'Der Türrahmen steht noch. Dahinter ist Himmel.':ulZu('x'))}
  const z=ulZu(h);if(z)return Nar(z);
  await go(h,5,8+UL_OBEN)}
{const alt=ents;ents=function(){const a=alt();if(!auFrei())return a;
  if(S.map!=='unterstadt'){if(UL_HAUS[S.map])for(const e of ulInnen([]))a.push({...e,y:e.y+UL_OBEN});return a}
  const l=ulLage(),nar=(id,x,y,prop,t,o={})=>a.push({id,x,y,prop,talk:()=>Nar(t),...o});
  for(const[x,y,h]of UL_TUEREN)a.push({id:'ultuer_'+(h||x+'_'+y),x,y,prop:'ultuer',offen:l==='abend'||l==='nacht'&&h==='usrosine'&&S.flags.auG5===9,talk:()=>ulTuer(h,x)});
  if(l==='vorher'||l==='tag'||l==='abend'){
    nar('ulkreide',24,10,'ulkreide',l==='vorher'?'Himmel und Hölle, mit Kreide auf das Pflaster gemalt. Der Stein liegt noch auf der Sieben.':'Himmel und Hölle, mit Kreide gemalt. Jemand zieht die Striche nach, damit der Regen sie nicht mitnimmt.',{flach:1});
    nar('ulholz',25,16,'holz','Brennholz, mit einer Schnur gebündelt. An der Schnur hängt ein Zettel: „Für alle. Jeder nur eins.“');
    if(l!=='abend')nar('ulbankg',12,6,'bank','Klaas’ Bank. In die Lehne ist ein Fisch geschnitzt. Er ist sehr groß.')}
  if(l==='danach'){
    nar('ultopf',6,10,'ulkorb','Ein Topf ohne Deckel, zum Wegwerfen an den Kanal gestellt. Der Deckel liegt ganz woanders.',{leer:1});
    nar('ulkreide',24,10,'ulkreide','Himmel und Hölle, mit Kreide gemalt. Der Regen hat schon die Hälfte mitgenommen.',{flach:1})}
  return a}}

/* ---------- Drinnen ---------- */
function ulInnen(a){
  const m=S.map,l=ulLage(),f=S.flags,sieg=!!S.seal;
  // breite Dinge sperren alle Felder, auf denen sie stehen
  const D=(id,x,y,prop,t,o={},b=1)=>{const talk=typeof t==='function'?t:()=>Nar(t);a.push({id,x,y,b,prop,talk,...o});for(let i=1;i<b;i++)a.push({id:id+'_'+i,x:x+i,y,spot:1,talk})};
  const bett=(x,t,c)=>{const talk=()=>Nar(t);a.push({id:'ulbett',x,y:2,prop:'ulbett',c,talk},{id:'ulbetto',x,y:1,spot:1,talk})};
  const wer=(id,x,y,look,n,t)=>a.push({id,x,y,look:LK[look]?look:'siedler',talk:()=>say(n,t)});
  if(l==='brand'){
    a.push({id:'ulruss',x:1,y:1,prop:'ulruss',flach:1,spot:0});
    for(const[x,y]of[[2,2],[8,1],[10,4],[3,6],[9,7]])D('ulas'+x,x,y,'asche','Asche. Sie riecht noch immer nach Brot.');
    const[p,t]={ustrine:['ulhocker','Der Stuhl am Fenster hat das Feuer überstanden. Auf dem Sitz liegt ein Fingerhut.'],uskuno:['ulkisteteller','Fünf Teller, schwarz vom Ruß. Keiner ist gesprungen.'],usjule:['ulzuber','Der Zuber war voll Wasser. Er ist das Einzige, was hier nicht gebrannt hat.'],usrosine:['ulofen','Der Ofen steht noch. Ein Ofen verbrennt nicht. Er ist kalt.'],usdorte:['ulbank','Die Ofenbank ist aus Stein gemauert. Jemand hat den Ruß weggewischt, nur an einer Stelle, so breit wie ein Mensch.']}[m];
    D('ulrest',4,4,p,t,{n:5,leer:1},p==='ulofen'?3:p==='ulzuber'||p==='ulbank'?2:1);return a}
  const neu=l==='danach';
  if(m==='ustrine'){
    bett(10,neu?'Das Bett ist gemacht. Am Fußende liegt ein zweites Kissen, für jemanden, der größer ist.':'Ein schmales Bett. Am Fußende liegt ein zweites Kissen, für jemanden, der größer ist.','#8a7a9a');
    D('ulherd',1,1,'ulherd',neu?'Der Herd ist kalt.':'Ein kleiner Herd. Im Topf ist Wasser mit einer Zwiebel darin.',{an:!neu});
    D('ultisch',4,4,'ultisch',()=>neu?Nar('Ein halbes Brot, hart wie Stein. Es ist die größere Hälfte. Die kleinere hat jemand mitgenommen.'):ulBriefTisch(),{v:neu?3:1,fertig:ulHat(1)()},2);
    D('ulstuhl',7,4,'ulhocker','Ein Stuhl am Fenster. Von hier sieht man die ganze Gasse bis zum Tor.');
    D('ulkiste',2,7,'kisten','Eine Kiste mit Männerhemden. Sie sind alle gebügelt.');
    if(neu)D('ulzettel',8,1,'haferliste',sieg?'Kreide am Türrahmen, in krakeliger Schattenschrift. Kael wischt sie mit dem Ärmel weg.':'Kreide am Türrahmen, in Trines Schrift: „Mattis, der Schlüssel liegt unter dem Topf.“');
  }else if(m==='uskuno'){
    D('ulbettk',1,1,'nachtlager','Zwei Decken auf Stroh. Glatt gestrichen.',{},2);
    [0,1,2].forEach(i=>D('ulkind'+i,8+i,6,'ulkinderbett',neu?'Ein Kinderbett. Die neuen Leute haben Holz darin gestapelt.':'Ein Kinderbett, sorgfältig gemacht. Kuno räuspert sich. „Die sind bei Verwandten.“',{v:i}));
    const fertig=ulHat(2)()||neu;D('ulleiter',9,1,'ulleiter',()=>neu?Nar('Eine Leiter. Das Dach darüber ist dicht. Jemand hat gute Arbeit gemacht.'):ulDach());
    if(!fertig)D('uleimer',7,2,'uleimer','Ein Eimer unter einem Loch im Dach. Er ist fast voll.',{tropf:1});
    D('ultisch',4,4,'ultisch',neu?'Fünf Teller. Die Siedler haben für jeden einen gefunden und fragen nicht, warum es genau fünf sind.':fertig?'Fünf Teller. Zwei sind leer gegessen. Drei sind sauber und bleiben stehen.':'Fünf Teller auf dem Tisch. Bei dreien ist nicht einmal ein Löffel dabei.',{v:0,voll:neu,satt:fertig},2);
    if(neu){wer('ulneuk',3,5,'siedler','Siedler','Es zieht hier nicht einmal. Der Vormieter muss ein ordentlicher Mann gewesen sein.');wer('ulneuk2',6,5,'siedlerin','Siedlerin','Die Kleinen wollen die Betten nicht. Sie sagen, da liegt schon jemand.')}
  }else if(m==='usjule'){
    D('ulzuber1',2,2,'ulzuber',neu?'Kaltes Wasser. Obenauf schwimmt ein Knopf.':'Heiße Lauge. Darin schwimmen dreißig Hemden der Palastwache.',{},2);D('ulzuber2',6,2,'ulzuber','Klares Wasser zum Spülen. Der Kanal liefert, der Himmel hilft nach.',{},2);
    D('ulwasch',1,5,'waesche','Eine Leine quer durch den Raum. Darunter muss man sich bücken.',{},3);
    D('ulkorb',9,5,'ulkorb',()=>neu?Nar('Ein Korb voller Hemden. In keiner Tasche ist ein Krümel.'):ulWaesche(),{leer:f.auG3>1&&!neu});D('ulkorb2',10,5,'ulkorb','Dieser Korb ist morgen dran. Und der darunter übermorgen.');
    D('ulglas',10,1,'uleimer',neu?'Ein Glas, ausgespült und leer. Früher waren Krümel darin.':'Ein Einmachglas, halb voll mit Krümeln. Sauber beschriftet: „Montag bis Mittwoch“.');
    if(neu)wer('ulneuj',5,4,'siedlerin','Siedlerin','Ich wasche jetzt für den Palast. Die Taschen schüttele ich aus dem Fenster aus. Sind ja nur Krümel.');
  }else if(m==='usrosine'){
    const nacht=l==='nacht',warm=neu||ulHat(5)()&&!(nacht&&f.auOf===2);
    D('ulofen',4,1,warm?'ulofenan':'ulofen',()=>neu?Nar(f.auG5===9&&f.auOf!==2?'Der Ofen brennt. Der neue Bäcker sagt, er war noch warm, als sie eingezogen sind.':'Der Ofen brennt. Auf dem Blech liegt Kuchen für die Oberstadt.'):ulBackofen(),{},3);
    D('ulregal',1,1,'ulregal',neu?'Weiße Brötchen, in Reihen. An jedem Fach steht ein Preis.':'Ein Brotregal. Rosine wischt es jeden Morgen ab, obwohl nichts darauf liegt.',{voll:neu},3);
    D('ultrog',8,2,'ultrog',neu?'Teig, so viel Teig. Er geht gerade auf.':'Ein Backtrog. Er riecht noch nach Sauerteig, wenn man die Nase ganz hineinsteckt.',{voll:neu},2);
    D('ulsack',10,6,'kisten',neu?'Mehlsäcke mit der Sonne des Königs. Frisch aus dem Speicher nebenan.':'Leere Mehlsäcke, ordentlich gefaltet. Rosine hat sie alle aufgehoben.');
    if(neu)wer('ulneur',6,5,'koch','Neuer Bäcker','Kuchen gibt es nur auf Vorbestellung, {Herr Ritter|Frau Ritterin}. Für die Gasse backe ich nicht. Hier wohnt ja keiner mehr, der Hunger hat.');
    if(nacht&&!f.auZ5)[['rosine',5],['klaas',4],['berte',6]].forEach(([k,x])=>a.push({id:'ulwarm'+x,x,y:3,look:k,shadow:sieg,talk:ulNachtOfen}));
  }else if(m==='usdorte'){
    const schlaf=l==='abend';
    D('ulofen',1,1,neu?'ulofen':'ulofenan',neu?'Der Ofen ist kalt. In der Asche steckt ein Suppenlöffel.':'Der Ofen gibt noch Wärme ab. Man könnte sich daran anlehnen und einfach stehen bleiben.',{},3);
    D('ulbank',4,1,'ulbank',neu?(sieg?'Auf der Ofenbank liegt eine gefaltete Decke. Darauf ein Zettel in Schattenschrift. Kael liest ihn nicht.':'Auf der Ofenbank liegt eine gefaltete Decke. Darauf ein Zettel: „Für Kael. Falls es spät wird.“'):'Die Ofenbank. Kael hat hier geschlafen wie ein Stein.',{schlaf},2);
    bett(10,'Dortes Bett. Der Quilt ist aus lauter alten Schürzen genäht.','#a85a4a');
    D('ultisch',5,4,'ultisch',neu?'Eine Schale mit Äpfeln. Sie sind runzlig geworden. Die roten liegen obenauf.':'Eine Schale mit Äpfeln. Die roten liegen obenauf.',{v:4},2);
    D('ulhut',8,1,'ulhocker','Auf dem Hocker liegt ein Hut. Er gehört dem Schreiber Hannes. Dorte bürstet ihn jeden Abend ab.',{hut:1});
    D('ulkiste',2,6,'kisten','Apfelkisten bis unter die Decke. Fast alle leer.');
    if(l==='tag'&&auN()===3&&!f.auKe)a.push({id:'audorte',x:7,y:6,look:'haendlerin',talk:auDorteTalk});
  }
  return a}

/* ---------- Der Kahn und der Rauch ---------- */
// Ein Lastkahn treibt durch den Kanal und gleitet unter den drei Brücken hindurch
function ulKahn(ox,oy){
  const l=ulLage();if(l==='nacht'||l==='leer'||l==='brand')return;
  const B=30*T,t=(now/1000*9)%(B+240),x=Math.round(t-110-ox),y=Math.round(11*T+9-oy+Math.sin(now/900));if(x>W+10||x<-100)return;
  g.save();g.beginPath();let von=0;for(const b of[3,14,26,30]){g.rect(von*T-ox,11*T-oy-20,(b-von)*T,4*T);von=b+1}g.clip();
  const R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};
  R(0,9,84,5,'rgba(10,20,30,.35)');R(2,2,80,10,'#1a1020');R(-2,0,8,8,'#1a1020');R(78,0,8,8,'#1a1020');R(3,3,78,8,'#6a4a30');R(3,3,78,2,'#a07850');R(-1,1,6,5,'#8a6440');R(79,1,6,5,'#8a6440');
  for(let i=0;i<5;i++){R(30+i*9,-5,9,9,'#1a1020');R(31+i*9,-4,7,7,i%2?'#d8c090':'#c4aa78');R(34+i*9,-2,2,3,'#9a1628')}
  // Der Schiffer mit seiner Stange
  R(13,-14,9,17,'#1a1020');R(14,-7,7,9,'#4a5c64');R(14,-13,7,6,'#dcb08c');R(12,-15,11,3,'#3e4a54');R(24,-22,2,32,'#1a1020');R(24,-22,1,31,'#a87c50');
  for(let i=0;i<4;i++){g.globalAlpha=.4;R(-14-i*9-(now/300|0)%4,6+i%2*4,7,1,'#c8dce8')}g.restore()}
{const alt=onEnter;onEnter=async function(){
  if(S.map==='unterstadt'&&auFrei()&&ulLage()==='vorher'&&!S.flags.usVor){S.flags.usVor=1;await sz('ulVorher');save()}
  return alt()}}
szNeu({ulVorher:[['','Als Kael die Gasse betritt, geht ein Fensterladen zu. Dann der nächste. Das Geräusch läuft bis zum Wasser hinunter.','As Kael steps into the lane, a shutter closes. Then the next one. The sound runs all the way down to the water.'],
 ['K','Sie haben Angst vor den Schatten. Arme Leute.','They’re afraid of the shadows. Poor people.']]});

/* ---------- Englisch ---------- */
wrEN({'Trines Stube':'Trine’s Room','Kunos Haus':'Kuno’s House','Waschküche':'The Wash House','Rosines Backstube':'Rosine’s Bakery','Dortes Stube':'Dorte’s Room','Neuer Bäcker':'New Baker',
 'Der Riegel liegt vor. Drinnen hält jemand den Atem an.':'The door is bolted. Inside, someone is holding their breath.','Die Tür ist zu. Drinnen rührt sich nichts.':'The door is closed. Nothing stirs inside.','Drinnen ist es dunkel. Dorte steht draußen am Topf.':'It’s dark inside. Dorte is out by the pot.',
 'Dortes Tür. An der Klinke hängt ein Zettel: „Bin am Stand.“':'Dorte’s door. A note hangs from the handle: “At the stall.”','Drinnen wird ein Riegel vorgeschoben. Ganz leise, aber man hört ihn.':'Inside, a bolt slides shut. Very quietly, but you can hear it.',
 'Eine kleine Stube mit elf Strohsäcken. Jeder ist ordentlich gemacht. Keiner sagt, für wen.':'A little room with eleven straw mattresses. Every one is neatly made. Nobody says for whom.','Die Tür steht offen. Im Flur hängt eine Jacke, dreimal geflickt.':'The door stands open. A jacket hangs in the hallway, mended three times over.',
 'An der Tür klebt ein Zettel mit dem Siegel des Königs: „Zu vergeben.“':'A notice with the King’s seal is stuck to the door: “Available.”','Der Türrahmen steht noch. Dahinter ist Himmel.':'The door frame is still standing. Behind it there is sky.',
 'Himmel und Hölle, mit Kreide auf das Pflaster gemalt. Der Stein liegt noch auf der Sieben.':'Hopscotch, chalked on the cobbles. The stone is still lying on seven.','Himmel und Hölle, mit Kreide gemalt. Jemand zieht die Striche nach, damit der Regen sie nicht mitnimmt.':'Hopscotch, drawn in chalk. Someone keeps going over the lines so the rain won’t take them.',
 'Himmel und Hölle, mit Kreide gemalt. Der Regen hat schon die Hälfte mitgenommen.':'Hopscotch, drawn in chalk. The rain has already taken half of it.','Brennholz, mit einer Schnur gebündelt. An der Schnur hängt ein Zettel: „Für alle. Jeder nur eins.“':'Firewood, tied up with string. A note hangs from the string: “For everyone. One each.”',
 'Klaas’ Bank. In die Lehne ist ein Fisch geschnitzt. Er ist sehr groß.':'Klaas’s bench. A fish is carved into the backrest. It is very big.','Ein Topf ohne Deckel, zum Wegwerfen an den Kanal gestellt. Der Deckel liegt ganz woanders.':'A pot without a lid, left by the canal to be thrown away. The lid is lying somewhere else entirely.',
 'Der Stuhl am Fenster hat das Feuer überstanden. Auf dem Sitz liegt ein Fingerhut.':'The chair by the window survived the fire. A thimble is lying on the seat.','Fünf Teller, schwarz vom Ruß. Keiner ist gesprungen.':'Five plates, black with soot. Not one of them is cracked.','Der Zuber war voll Wasser. Er ist das Einzige, was hier nicht gebrannt hat.':'The tub was full of water. It’s the only thing in here that didn’t burn.',
 'Der Ofen steht noch. Ein Ofen verbrennt nicht. Er ist kalt.':'The oven is still standing. Ovens don’t burn. It is cold.','Die Ofenbank ist aus Stein gemauert. Jemand hat den Ruß weggewischt, nur an einer Stelle, so breit wie ein Mensch.':'The bench by the stove is built of stone. Someone has wiped away the soot, in just one spot, as wide as a person.',
 'Das Bett ist gemacht. Am Fußende liegt ein zweites Kissen, für jemanden, der größer ist.':'The bed is made. A second pillow lies at the foot of it, for someone taller.','Ein schmales Bett. Am Fußende liegt ein zweites Kissen, für jemanden, der größer ist.':'A narrow bed. A second pillow lies at the foot of it, for someone taller.','Der Herd ist kalt.':'The stove is cold.','Ein kleiner Herd. Im Topf ist Wasser mit einer Zwiebel darin.':'A small stove. The pot holds water with an onion in it.',
 'Ein halbes Brot, hart wie Stein. Es ist die größere Hälfte. Die kleinere hat jemand mitgenommen.':'Half a loaf, hard as stone. It is the bigger half. Someone took the smaller one along.','Ein Stuhl am Fenster. Von hier sieht man die ganze Gasse bis zum Tor.':'A chair by the window. From here you can see the whole lane, right up to the gate.','Eine Kiste mit Männerhemden. Sie sind alle gebügelt.':'A chest of men’s shirts. They have all been ironed.',
 'Kreide am Türrahmen, in krakeliger Schattenschrift. Kael wischt sie mit dem Ärmel weg.':'Chalk on the door frame, in scrawled shadow script. Kael wipes it off with a sleeve.','Kreide am Türrahmen, in Trines Schrift: „Mattis, der Schlüssel liegt unter dem Topf.“':'Chalk on the door frame, in Trine’s handwriting: “Mattis, the key is under the pot.”',
 'Zwei Decken auf Stroh. Glatt gestrichen.':'Two blankets on straw. Smoothed flat.','Ein Kinderbett. Die neuen Leute haben Holz darin gestapelt.':'A child’s bed. The new people have stacked firewood in it.','Ein Kinderbett, sorgfältig gemacht. Kuno räuspert sich. „Die sind bei Verwandten.“':'A child’s bed, carefully made. Kuno clears his throat. “They’re with relatives.”',
 'Eine Leiter. Das Dach darüber ist dicht. Jemand hat gute Arbeit gemacht.':'A ladder. The roof above it is sound. Somebody did good work.','Ein Eimer unter einem Loch im Dach. Er ist fast voll.':'A bucket under a hole in the roof. It’s nearly full.','Fünf Teller. Die Siedler haben für jeden einen gefunden und fragen nicht, warum es genau fünf sind.':'Five plates. The settlers found one for each of them and don’t ask why there are exactly five.',
 'Fünf Teller. Zwei sind leer gegessen. Drei sind sauber und bleiben stehen.':'Five plates. Two have been scraped clean. Three were never used and stay where they are.','Fünf Teller auf dem Tisch. Bei dreien ist nicht einmal ein Löffel dabei.':'Five plates on the table. Three of them don’t even have a spoon.',
 'Es zieht hier nicht einmal. Der Vormieter muss ein ordentlicher Mann gewesen sein.':'There isn’t even a draft in here. The last tenant must have been a tidy man.','Die Kleinen wollen die Betten nicht. Sie sagen, da liegt schon jemand.':'The little ones won’t use the beds. They say somebody’s already in them.',
 'Kaltes Wasser. Obenauf schwimmt ein Knopf.':'Cold water. A button is floating on top.','Heiße Lauge. Darin schwimmen dreißig Hemden der Palastwache.':'Hot lye. Thirty palace guard shirts are floating in it.','Klares Wasser zum Spülen. Der Kanal liefert, der Himmel hilft nach.':'Clear water for rinsing. The canal provides, the sky helps out.','Eine Leine quer durch den Raum. Darunter muss man sich bücken.':'A line strung right across the room. You have to duck under it.',
 'Ein Korb voller Hemden. In keiner Tasche ist ein Krümel.':'A basket full of shirts. There isn’t a crumb in any of the pockets.','Dieser Korb ist morgen dran. Und der darunter übermorgen.':'This basket is for tomorrow. And the one below it for the day after.','Ein Glas, ausgespült und leer. Früher waren Krümel darin.':'A jar, rinsed and empty. There used to be crumbs in it.','Ein Einmachglas, halb voll mit Krümeln. Sauber beschriftet: „Montag bis Mittwoch“.':'A preserving jar, half full of crumbs. Neatly labeled: “Monday to Wednesday.”',
 'Ich wasche jetzt für den Palast. Die Taschen schüttele ich aus dem Fenster aus. Sind ja nur Krümel.':'I do the palace’s washing now. I shake the pockets out of the window. They’re only crumbs, after all.',
 'Der Ofen brennt. Der neue Bäcker sagt, er war noch warm, als sie eingezogen sind.':'The oven is burning. The new baker says it was still warm when they moved in.','Der Ofen brennt. Auf dem Blech liegt Kuchen für die Oberstadt.':'The oven is burning. There’s cake for the upper town on the tray.','Weiße Brötchen, in Reihen. An jedem Fach steht ein Preis.':'White rolls, in rows. Every shelf has a price on it.','Ein Brotregal. Rosine wischt es jeden Morgen ab, obwohl nichts darauf liegt.':'A bread shelf. Rosine wipes it down every morning, though there is nothing on it.',
 'Teig, so viel Teig. Er geht gerade auf.':'Dough, so much dough. It’s rising.','Ein Backtrog. Er riecht noch nach Sauerteig, wenn man die Nase ganz hineinsteckt.':'A kneading trough. It still smells of sourdough if you stick your nose right in.','Mehlsäcke mit der Sonne des Königs. Frisch aus dem Speicher nebenan.':'Flour sacks stamped with the King’s sun. Fresh from the granary next door.','Leere Mehlsäcke, ordentlich gefaltet. Rosine hat sie alle aufgehoben.':'Empty flour sacks, neatly folded. Rosine has kept every one.',
 'Kuchen gibt es nur auf Vorbestellung, {Herr Ritter|Frau Ritterin}. Für die Gasse backe ich nicht. Hier wohnt ja keiner mehr, der Hunger hat.':'Cake is by order only, {sir|my lady}. I don’t bake for the lane. There’s nobody left down here who’s hungry.',
 'Der Ofen ist kalt. In der Asche steckt ein Suppenlöffel.':'The stove is cold. A soup spoon is sticking out of the ashes.','Der Ofen gibt noch Wärme ab. Man könnte sich daran anlehnen und einfach stehen bleiben.':'The stove is still giving off heat. You could lean against it and simply stay there.','Auf der Ofenbank liegt eine gefaltete Decke. Darauf ein Zettel in Schattenschrift. Kael liest ihn nicht.':'A folded blanket lies on the bench by the stove. On it is a note in shadow script. Kael doesn’t read it.',
 'Auf der Ofenbank liegt eine gefaltete Decke. Darauf ein Zettel: „Für Kael. Falls es spät wird.“':'A folded blanket lies on the bench by the stove. On it is a note: “For Kael. In case it gets late.”','Die Ofenbank. Kael hat hier geschlafen wie ein Stein.':'The bench by the stove. Kael slept here like a log.','Dortes Bett. Der Quilt ist aus lauter alten Schürzen genäht.':'Dorte’s bed. The quilt is sewn from old aprons.',
 'Eine Schale mit Äpfeln. Sie sind runzlig geworden. Die roten liegen obenauf.':'A bowl of apples. They’ve gone wrinkled. The red ones are on top.','Eine Schale mit Äpfeln. Die roten liegen obenauf.':'A bowl of apples. The red ones are on top.','Auf dem Hocker liegt ein Hut. Er gehört dem Schreiber Hannes. Dorte bürstet ihn jeden Abend ab.':'A hat lies on the stool. It belongs to Hannes the clerk. Dorte brushes it every evening.','Apfelkisten bis unter die Decke. Fast alle leer.':'Apple crates stacked to the ceiling. Nearly all of them empty.'
});
