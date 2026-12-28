// Sunseal · Geister früherer Helden: Halle der Helden, vier Begegnungen, Walrams Kampf, „Die vor mir“ und ihr Auftritt im Finale
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach geheimboss.js und zweitgestalt.js, vor risse.js). Bilder und Werte: geistgegner.js
/* Freiwilliger Nebenweg ab Kapitel 2. In der Halle der Helden (Sonnenburg) stehen vier Statuen, jede nennt den Ort ihres Geistes.
   Jeder Geist erzählt erst das Lied des Ordens und dann, wenn Kael fragt oder das Siegel genug Risse hat, was wirklich war.
   Danach entscheidet Kael: weiter feiern (der Geist bleibt gefangen) oder die Wahrheit sagen (er darf gehen).
   Zustand in S.flags:
     eh_halle    Halle betreten           eh_s_<name>  Inschrift gelesen
     eh_<name>   1 getroffen, 2 weiter gefeiert, 3 Wahrheit gesagt
     eh_wkampf   Walram hat die Wahrheit gehört und will kämpfen (1), ist besiegt (2)
     eh_tuch     das Tuch vom fünften Sockel ist gefallen, Kael kann „Die vor mir“ */
const EH={
  alrun:{n:'Alrun',ab:3,map:'pass',stein:[7,14],x:9,y:14,risse:12},
  walram:{n:'Walram',ab:2,map:'moor',stein:[6,14],x:8,y:14,risse:9},
  isolde:{n:'Isolde',ab:2,map:'kessel',stein:[16,12],x:14,y:11,risse:9},
  rainald:{n:'Rainald',ab:3,map:'wald',stein:[20,12],x:22,y:12,risse:12}
},EH_IDS=Object.keys(EH);
const ehSt=id=>S.flags['eh_'+id]||0,ehFertig=()=>EH_IDS.every(id=>ehSt(id)>=2),ehFrei=()=>EH_IDS.filter(id=>ehSt(id)===3);
const ehDa=()=>!!(S&&!S.tt&&!S.rb&&!S.auR&&S.flags.hirte&&S.chap>=2&&!(S.flags.endB&&!S.flags.route));
// Ohne Siegel oder mit genug Rissen glaubt Kael das Lied nicht mehr
const ehSieht=id=>!S.seal||riss()>=EH[id].risse;

/* ---------- Die Halle ---------- */
// Ħ Wand aus hellem Stein, ħ Marmor, Ŧ Teppich
MAPS.heldenhalle={name:'Halle der Helden',bg:'dom',lv:10,rows:[
  'ĦĦĦĦĦĦĦĦĦĦĦĦĦĦĦĦĦĦĦĦ',
  'ĦĦĦĦĦĦĦĦĦĦĦĦĦĦĦĦĦĦĦĦ',
  'ĦĦĦĦĦĦĦĦĦĦĦĦĦĦĦĦĦĦĦĦ',
  'ĦĦħħħħħħħħħħħħħħħħĦĦ',
  'ĦĦħħħħħħħħħħħħħħħħĦĦ',
  'ĦĦħħħħħħħŦŦħħħħħħħĦĦ',
  'ĦĦħħħħħħħŦŦħħħħħħħĦĦ',
  'ĦĦħħħħħħħŦŦħħħħħħħĦĦ',
  'ĦĦħħħħħħħŦŦħħħħħħħĦĦ',
  'ĦĦħħħħħħħŦŦħħħħħħħĦĦ',
  'ĦĦħħħħħħħŦŦħħħħħħħĦĦ',
  'ĦĦħħħħħħħŦŦħħħħħħħĦĦ',
  'ĦĦĦĦĦĦĦĦĦŦŦĦĦĦĦĦĦĦĦĦ',
  'ĦĦĦĦĦĦĦĦĦŦŦĦĦĦĦĦĦĦĦĦ'],
  exits:[{x:9,y:13,to:'burg',tx:8,ty:5},{x:10,y:13,to:'burg',tx:8,ty:5}]};
ORT_IMMER.add('heldenhalle');slKarte('heldenhalle','burg');SOLID.add('Ħ');
{const R=k=>k.map(lsC),ma=R(['#cfcad6','#c4bfce','#d8d4de','#bdb8c8']),fu=lsC('#9c96ac'),ad=lsC('#aca6ba');
  lsArt('ehmarmor',1,(x,y)=>{if(x%16===15||y%16===15)return fu;const i=x>>4,j=y>>4;if(Math.abs((x+Math.sin(y*.31+i*2)*3)%23-7)<.8&&lsRnd(i,j,861)>.45)return ad;return lsHell(ma[(i+j)%2?lsRnd(i,j,862)>.5?1:3:lsRnd(i,j,863)>.5?0:2],.96+lsRausch(x,y,9,864)*.08)});
  const te=lsC('#33427a'),td=lsC('#26325e'),tg=lsC('#d8a84a');
  lsArt('ehteppich',2,(x,y)=>{const a=(x+16)%32;if(a<2||a>29)return tg;if(a===4||a===27)return td;return lsHell((x+y)%8===0||(x-y+64)%8===0?td:te,.95+.1*lsRnd(x,y,871))});
  const wa=R(['#e2dccc','#d8d0be','#ebe6d8']),fg=lsC('#b4a892'),go=lsC('#d8a84a'),gd=lsC('#8a6430');
  lsArt('ehwand',9,(x,y)=>lsHell(lsC('#3a3448'),.9+.2*lsRausch(x,y,8,881)),
    {hoch:20,ruhig:1,wand:(x,y,t,h)=>t<2?go:t===2?gd:t>h-3?fg:(t%8===7||(x+(t>>3)%2*8)%16===15)?fg:lsHell(wa[lsRnd((x+(t>>3)%2*8)>>4,t>>3,882)*3|0],1.05-.18*t/h),lippe:'#f4efe2'});
  Object.assign(LS_BODEN,{Ħ:'ehwand',ħ:'ehmarmor',Ŧ:'ehteppich'})}
{const alt=paint,F={Ħ:'#3a3448',ħ:'#cfcad6',Ŧ:'#33427a'};paint=function(t,ch,v){if(!F[ch])return alt(t,ch,v);t.fillStyle=F[ch];t.fillRect(0,0,16,16)}}
LI_ORT.heldenhalle={art:'innen',t:['#fff4de','#b8b0cc'],kante:['255,226,170',.6],radius:[96,'255,220,160',.3]};
{const alt=wantMusic;wantMusic=function(){const r=alt();return r&&S&&S.map==='heldenhalle'&&mode==='walk'&&!BGM?'kloster':r}}

/* ---------- Statuen, Sockel, Gedenksteine ---------- */
// Statuen aus geisterbild.js: Alrun und Walram schauen nach rechts, Isolde und Rainald nach links, alle zur Mitte
const EH_STATUE={k:1.15,kk:1.1,b:96,x:48,h:112,art:'stein'};
function ehStatueMalen(id,x,y,sp){const J=ehbHalt(id,'statue');g.drawImage(ehbBild(id,{...EH_STATUE,J,sp}),Math.round(x)-48,Math.round(y)-111)}
function ehSockel(R,x,y,b,h){R(x-2,y+13,b+4,4,'rgba(30,24,50,.35)');R(x-1,y+15-h,b+2,h+1,'#1a1626');R(x,y+16-h,b,h-1,'#b4aebf');R(x,y+16-h,b,2,'#efecf2');R(x,y+18-h,2,h-4,'#d0ccd8');R(x+b-2,y+18-h,2,h-4,'#8c869c');R(x-1,y+13,b+2,3,'#1a1626');R(x,y+13,b,2,'#c8c4d0');
  R(x+5,y+19-h,b-10,5,'#5a3c18');R(x+6,y+20-h,b-12,3,'#d8a84a');for(let i=0;i<b-14;i+=3)R(x+7+i,y+21-h,2,1,'#8a6024')}
ORT_BILD.ehstatue=function(R,x,y,e){ehSockel(R,x-6,y,28,13);const wahr=ehSt(e.id_)===3;
  ehStatueMalen(e.id_,x+8,y+4,e.id_==='isolde'||e.id_==='rainald'?1:0);
  // Wer die Wahrheit gehört hat, geht: Zu Füßen der leeren Statue liegen Blumen
  if(wahr)for(const[a,b,c]of[[-4,10,'#e8587a'],[0,12,'#f4f0ff'],[4,10,'#ffd060'],[9,12,'#8ab8ff'],[14,10,'#e8587a'],[18,12,'#f4f0ff']]){R(x+a,y+b+1,1,4,'#4a7a3a');R(x+a-1,y+b-1,3,3,'#1a1626');R(x+a-1,y+b-1,3,2,c)}};
ORT_BILD.ehsockel=function(R,x,y){const X=x+8;ehSockel(R,X-8,y,32,15);
  if(S.flags.eh_tuch){const k=S.party.find(m=>m.id==='kael')||mkMember('kael');ehStatueMalen(lookOf(k).pid==='kaela'?'kaela':'kael',X+8,y+2,0);
    // das Tuch liegt daneben
    R(X+18,y+9,16,7,'#1a1626');R(X+19,y+10,14,5,'#7a2436');R(X+21,y+9,7,3,'#a83a4a');R(X+20,y+13,12,1,'#d8a84a');return}
  g.drawImage(ehbVerhuellt(Math.round(Math.sin(now/1400)*2)/2),X+8-48,y+10-111)};
// Das Haus der Halle: ein kleiner Tempel aus hellem Stein zwischen Laden und Kathedrale. x,y ist das Feld der Tür
ORT_BILD.ehtor=function(R,x,y){const c=x+8,U='#1a1226',L='#f6f1e8',H='#dcd5da',M='#b9b1c0',D='#8d859c',T='#645c78',G='#e0a830',g1='#ffdf7a',g2='#9a6418';
  const tief=y+16;
  // Stufen
  for(const[a,b,w]of[[1,24,H],[4,22,L],[7,20,H]]){R(c-b-1,tief-a-3,b*2+2,4,U);R(c-b,tief-a-2,b*2,2,w);R(c-b,tief-a,b*2,1,D)}
  // Rückwand im Schatten der Vorhalle
  R(c-20,y-20,40,27,U);R(c-19,y-19,38,26,T);R(c-19,y-19,38,3,'#4a4360');for(let i=0;i<4;i++)R(c-19,y-13+i*6,38,1,'#564e6c');
  // Nischen mit Lorbeer, dahinter warmes Licht
  for(const a of[-14,11]){R(c+a-1,y-12,5,11,U);R(c+a,y-11,3,9,'#3a3050');R(c+a+1,y-9,1,5,g1);R(c+a,y-7,3,2,G)}
  // Tür mit zwei Flügeln und goldener Sonne
  R(c-8,y-14,16,21,U);R(c-7,y-13,14,20,L);R(c-6,y-12,12,19,U);R(c-5,y-11,5,18,'#8a5630');R(c,y-11,5,18,'#74462a');R(c-5,y-11,10,1,'#b87c48');R(c-5,y-11,1,18,'#a86c3c');
  for(const a of[-6,2]){R(c-5,y+a,10,1,g2)}R(c-3,y-4,6,4,g2);R(c-2,y-5,4,6,g2);R(c-2,y-4,4,4,G);R(c-1,y-3,2,2,g1);R(c-1,y+4,1,2,g1);R(c,y+4,1,2,g1);
  // vier Säulen
  for(const a of[-20,-12,8,16]){R(c+a-1,y-19,6,27,U);R(c+a,y-17,4,23,H);R(c+a,y-17,1,23,L);R(c+a+2,y-17,1,23,M);R(c+a+3,y-17,1,23,D);R(c+a-1,y-19,6,2,L);R(c+a-1,y-17,6,1,D);R(c+a-1,y+5,6,2,H);R(c+a-1,y+6,6,1,D)}
  // Gebälk mit goldenem Fries
  R(c-24,y-27,48,8,U);R(c-23,y-26,46,6,H);R(c-23,y-26,46,1,L);R(c-23,y-21,46,1,D);R(c-20,y-24,40,2,g2);for(let i=0;i<13;i++)R(c-19+i*3,y-24,2,1,G);
  // Giebel mit Sonne
  for(let i=0;i<13;i++){const b=24-i*1.85|0;R(c-b-1,y-28-i,b*2+2,2,U)}
  for(let i=0;i<12;i++){const b=22-i*1.85|0;R(c-b,y-28-i,b*2,1,i<1?D:M);R(c-b,y-28-i,3,1,L);R(c+b-3,y-28-i,3,1,H)}
  for(const[a,b,w,h]of[[-1,-38,2,2],[-1,-29,2,1],[-7,-34,2,2],[5,-34,2,2],[-5,-37,1,1],[4,-37,1,1],[-5,-31,1,1],[4,-31,1,1]])R(c+a,y+b,w,h,G);
  R(c-4,y-36,8,6,U);R(c-3,y-37,6,8,U);R(c-3,y-35,6,4,G);R(c-2,y-36,4,6,G);R(c-2,y-35,3,3,g1);R(c-1,y-35,1,1,'#fffbe0');
  // Figuren auf dem Dach: Sonnenscheibe und zwei Schalen
  R(c-1,y-44,2,4,U);R(c-3,y-50,6,6,U);R(c-2,y-49,4,4,G);R(c-1,y-49,2,2,g1);
  for(const a of[-24,20]){R(c+a-1,y-33,6,6,U);R(c+a,y-32,4,1,g1);R(c+a,y-31,4,2,G);R(c+a+1,y-29,2,1,g2)}};
ORT_BILD.ehstein=function(R,x,y,e){const an=ehWach(e.id_);R(x,y+12,17,3,'rgba(20,20,40,.35)');R(x+2,y-7,12,21,'#141226');R(x+4,y-9,8,3,'#141226');R(x+3,y-6,10,19,'#8a8698');R(x+5,y-8,6,3,'#a4a0b2');R(x+3,y-6,2,19,'#b0acbe');R(x+12,y-4,1,17,'#5e5a6e');R(x+1,y+12,14,3,'#141226');R(x+2,y+12,12,2,'#7a7688');
  R(x+6,y-4,4,4,an?'#cfe6ff':'#d8a84a');R(x+7,y-6,2,8,an?'#cfe6ff':'#d8a84a');R(x+4,y-3,8,2,an?'#cfe6ff':'#d8a84a');for(const b of[4,6,8])R(x+5,y+b,6-(b===8?2:0),1,'#4a465a');
  if(ehSt(e.id_)===3){R(x+1,y+9,3,3,'#1a1626');R(x+1,y+9,3,2,'#f4f0ff');R(x+2,y+12,1,2,'#4a7a3a')}};
// Wacht der Geist, trägt der Stein das Licht für ihn: ehwach_<name> leuchtet dort, wo der Geist steht
for(const id of EH_IDS){const E=EH[id],dx=(E.x-E.stein[0])*16,dy=(E.y-E.stein[1])*16;LI_DING['ehwach_'+id]=[46,'178,212,255',dx+8,dy-10,.5];
  ORT_BILD['ehwach_'+id]=function(R,x,y,e){const k=.5+.5*Math.sin(now/600),X=x+dx+8,Y=y+dy;g.save();for(const[r,a]of[[24,.07],[17,.09],[11,.1]]){g.globalAlpha=a+.03*k;g.fillStyle='#a8ccff';g.beginPath();g.ellipse(X,Y+2,r,r*1.15,0,0,7);g.fill()}
    for(let i=0;i<5;i++){const q=(now/2600+i*.2)%1;g.globalAlpha=(1-q)*.85;g.fillStyle='#e8f4ff';g.fillRect(Math.round(X-8+i*3.6+Math.sin(now/500+i)*2),Math.round(Y+12-q*34),1,1)}g.restore();ORT_BILD.ehstein(R,x,y,e)}}
LI_FLACH.add('ehgeist');LI_DING.ehtor=[50,'255,206,110',8,4,1];
// Walram steht Wache, das Schwert vor sich; nach dem Kampf ist es im Moor versunken
// Geister leuchten von selbst: Was die Nacht über sie legt, wird danach zum Teil wieder aufgehellt
let ehLeucht=[];
ORT_BILD.ehgeist=function(R,x,y,e){const o={art:e.mensch?'mensch':'geist',links:e.links,alpha:e.alpha,pose:e.id_==='walram'?(S.flags.eh_wkampf>=2?'leer':'statue'):'idle'};ehbKarte(e.id_,x,y,o);ehLeucht.push([e.id_,x,y,o])};
{const alt=ortsDunkel;ortsDunkel=function(ox,oy){alt(ox,oy);const l=ehLeucht;ehLeucht=[];for(const[id,x,y,o]of l)ehbKarte(id,x,y,{...o,alpha:(o.alpha==null?1:o.alpha)*(o.art==='mensch'?.5:.68),nach:1})}}

/* ---------- Texte ---------- */
RISS_K.isolde='Einundzwanzig Risse. Und dann hat sie nicht mehr hingesehen.';RISS_K.sockel='Achthundertzwölf. Das ist dieses Jahr.';
wrEN({[RISS_K.isolde]:'Twenty-one cracks. And then she never looked again.',[RISS_K.sockel]:'Eight hundred and twelve. That’s this year.'});
szNeu({
 ehHalle:[['','Ein kleiner Raum, der nach Kalk und Bienenwachs riecht. Vier Helden aus Stein sehen über Kael hinweg.','A small room that smells of lime and beeswax. Four heroes of stone gaze over Kael’s head.'],
  ['','Alle vier tragen ein Siegel auf der Brust. Es ist das Einzige hier, das jemand vergoldet hat.','All four wear a seal on their chest. It is the only thing in here that anyone bothered to gild.'],
  ['Cassian','Als Rekrut durfte ich hier einmal den Boden wischen. Ich habe zwei Wochen davon erzählt.','As a recruit, I was once allowed to mop this floor. I talked about it for two weeks.',()=>has('cassian')],
  ['K','Alle vier trugen ein Siegel, lange vor mir. Keiner von ihnen hat je gezweifelt.','All four wore a seal, long before me. Not one of them ever doubted.',()=>!!S.seal],
  ['K','Alle vier trugen ein Siegel, lange vor mir. Ich wüsste gern, was sie gesehen haben.','All four wore a seal, long before me. I’d like to know what they saw.',()=>!S.seal],
  ['','Ganz hinten steht ein fünfter Sockel. Darüber hängt ein Tuch.','At the very back stands a fifth pedestal. A cloth hangs over it.']],
 ehSockel:[['','Unter dem Tuch zeichnet sich eine Schulter ab. Sie kommt Kael bekannt vor.','A shoulder shows beneath the cloth. It looks familiar to Kael.'],
  ['Steinmetz Hartwin','Nicht anheben, bitte! Der ist noch nicht... Der wird noch gebraucht.','Don’t lift it, please! That one isn’t... That one is still in use.',()=>ehHartwin()]],
 ehHartwin1:[['Steinmetz Hartwin','Vorsicht, nasser Kalk. Ich bin Hartwin. Ich mache die Helden.','Careful, wet lime. I’m Hartwin. I make the heroes.'],
  ['K','Man wird nicht gemacht. Man wird erwählt.','Heroes aren’t made. They’re chosen.',()=>!!S.seal],
  ['Steinmetz Hartwin','Das auch. Aber danach komme ich. Die Nase ist immer das Schwerste. Die meisten sehen auf Bildern besser aus als vorher.','That too. But then it’s my turn. The nose is always the hardest part. Most of them look better in stone than they ever did before.'],
  ['Steinmetz Hartwin','Komisch ist nur: Es bringt nie jemand Blumen. Lieder singen sie. Aber geweint hat hier noch keiner.','There’s just one odd thing: nobody ever brings flowers. They sing songs. But no one has ever cried in here.']],
 ehHartwin2:[['Steinmetz Hartwin','Lest ruhig, was auf den Sockeln steht. Die Buchstaben sind von mir. Der Inhalt kommt von oben.','Do read what it says on the pedestals. The letters are mine. The words come from above.']],
 ehHartwin3:[['Steinmetz Hartwin','Da liegen Blumen! Wart Ihr das? In vierzig Jahren liegen hier zum ersten Mal Blumen.','There are flowers here! Was that you? Forty years, and these are the first flowers.']],
 ehHartwin4:[['Steinmetz Hartwin','Ich mache Euch die Jahreszahl wieder weg, wenn Ihr wollt. Stein ist geduldig. Man braucht nur etwas Kitt.','I can take the date off again, if you like. Stone is patient. All you need is a bit of putty.'],
  ['K','Lasst sie stehen. Ich will wissen, was Ihr vorhabt.','Leave it. I want to know what you have planned.',()=>!S.seal],
  ['K','Lasst sie. Es ist sicher eine Ehre.','Leave it. I’m sure it’s an honor.',()=>!!S.seal]],

 ehI_alrun:[['','„Alrun, die Erste. Im Jahr 552 trug sie das Licht in die Berge.“','“Alrun the First. In the year 552 she carried the Light into the mountains.”'],
  ['','Darunter steht klein, mit Kreide: „Am Sternenturm. Nachts. Sie friert nicht, sie tut nur so.“','Below it, small and in chalk: “By the Star Tower. At night. She isn’t cold, she only pretends to be.”']],
 ehI_walram:[['','„Walram, der Reine. Im Jahr 712 schlug er im Irrmoor die erste Schattenbrut. Er ließ keinen übrig.“','“Walram the Pure. In the year 712 he struck down the first brood of shadows in the bog. He left none alive.”'],
  ['','Mit Kreide darunter: „Steht nachts immer noch da. Im Westen, am trockenen Ufer. Nicht hinter ihm stehen.“','Below it, in chalk: “Still stands there at night. In the west, on the dry bank. Don’t stand behind him.”']],
 ehI_isolde:[['','„Isolde, die Unbeirrte. Im Jahr 782 ritt sie nach Kessel. Sie hat nie gezweifelt.“','“Isolde the Unwavering. In the year 782 she rode to Kessel. She never doubted.”'],
  ['','Mit Kreide darunter: „Geht dort auf und ab. Sieht einen nicht an.“','Below it, in chalk: “Walks up and down there. Won’t look at you.”']],
 ehI_rainald:[['','„Rainald, der Treue. Im Jahr 806 fiel er im Nebelwald. Die Schatten nahmen ihn uns.“','“Rainald the Loyal. In the year 806 he fell in the Mistwood. The shadows took him from us.”'],
  ['K','Ich war ein Kind, als er durch Aurenhall ritt. Ich hatte ein Schwert aus Holz. Er hat mir zugewinkt.','I was a child when he rode through Aurenhall. I had a wooden sword. He waved to me.'],
  ['','Mit Kreide darunter: „Nachts auf der Lichtung im Osten. Er ist nett.“','Below it, in chalk: “At night, in the eastern clearing. He’s nice.”']],

 ehalrun_1:[['','Am Fuß des Sternenturms steht eine Frau im Schnee. Er fällt durch sie hindurch.','A woman is standing in the snow at the foot of the Star Tower. It falls right through her.'],
  ['Alrun','Schon wieder einer mit einem Siegel. Setz dich. Du willst sicher das Lied hören.','Another one with a seal. Sit down. I expect you want to hear the song.',()=>!!S.seal],
  ['Alrun','Du hast deins abgenommen. Setz dich. Das Lied kennst du trotzdem, oder?','You’ve taken yours off. Sit down. You know the song anyway, don’t you?',()=>!S.seal],
  ['Alrun','„Alrun trug das Licht hinauf, da wich die Nacht zurück.“ Zweihundertsechzig Jahre singen sie das schon. Es reimt sich nicht einmal.','“Alrun bore the Light on high, and backward fell the night.” They’ve been singing it for two hundred and sixty years. It doesn’t even rhyme.'],
  ['K','Ihr wart die Erste. Mit Euch hat alles angefangen.','You were the first. It all began with you.']],
 ehalrun_wieder:[['Alrun','Da bist du wieder. Die zweite Strophe ist auch nicht besser.','There you are again. The second verse is no better.']],
 ehalrun_riss:[['','Das Siegel auf Kaels Brust knistert. Alrun hört mitten im Vers auf.','The seal on Kael’s chest crackles. Alrun stops in the middle of a line.',()=>!!S.seal],
  ['Alrun','Du glaubst das Lied nicht mehr. Wie schön. Dann muss ich nicht zu Ende singen.','You don’t believe the song anymore. How lovely. Then I needn’t finish it.']],
 ehalrun_weg:[['Alrun','Geh nur. Ich fange einfach von vorn an.','Go on, then. I’ll just start from the beginning.']],
 ehalrun_2:[['','Das Blau weicht aus ihr. Für einen Augenblick hat sie braunes Haar und rote Wangen.','The blue drains out of her. For a moment she has brown hair and red cheeks.'],
  ['Alrun','Mein Siegel war noch ehrlich. Es zeigte mir die Toten, die den Weg nicht fanden. Ich nahm sie an der Hand und brachte sie heim.','My seal was still honest. It showed me the dead who couldn’t find their way. I took them by the hand and led them home.'],
  ['Alrun','Keine Schlacht. Kein Strahlen. Es war vor allem viel zu laufen.','No battle. No blaze of glory. Mostly it was a lot of walking.'],
  ['K','Und warum singen sie es dann anders?','Then why does the song say otherwise?'],
  ['Alrun','Weil ich gesehen habe, was die Gründer mit sich gemacht haben. In einer Halle, bei Nacht. Ich stand an der Tür und hielt die Laterne.','Because I saw what the founders did to themselves. In a hall, at night. I stood at the door and held the lantern.'],
  ['Alrun','Ich habe weggesehen. Dann habe ich geschwiegen. Dafür bekam ich ein Lied.','I looked away. Then I kept silent. For that, they gave me a song.'],
  ['Alrun','Was sagst du ihnen da unten, wenn sie nach mir fragen?','What will you tell them down there, when they ask about me?']],
 ehalrun_h:[['Alrun','Das ist freundlich von dir.','That is kind of you.'],
  ['','Sie sagt es wie jemand, der zum dritten Mal dasselbe geschenkt bekommt.','She says it like someone who has been given the same present for the third time.'],
  ['Alrun','Nimm die Laterne mit. Man hat sie vergoldet. Im Lied kommt sie nicht vor.','Take the lantern. They had it gilded. It isn’t in the song.'],
  ['','Der Schnee fällt wieder durch sie hindurch. Leise fängt sie bei der ersten Strophe an.','The snow falls through her again. Softly, she begins at the first verse.']],
 ehalrun_w:[['Alrun','Ja.','Yes.'],
  ['Alrun','So kurz ist das also. Zweihundertsechzig Jahre habe ich nach dem Satz gesucht.','So it’s as short as that. Two hundred and sixty years I’ve been looking for that sentence.'],
  ['','Sie stellt die Laterne in den Schnee. Sie brennt noch.','She sets the lantern down in the snow. It is still burning.'],
  ['Alrun','Nimm du sie. Hier oben laufen noch viele herum, die heimwollen.','You take it. There are plenty still wandering up here who want to go home.'],
  ['','Dann ist da nur noch Schnee. Er bleibt liegen, wo sie stand.','Then there is only snow. Where she stood, it settles.']],
 ehalrun_nach2:[['Alrun','„Alrun trug das Licht hinauf...“ Ach, du bist es. Hör nicht hin. Oder doch. Alle hören hin.','“Alrun bore the Light on high...” Oh, it’s you. Don’t listen. Or do. Everybody does.']],

 ehwalram_1:[['','Im Nebel steht ein Ritter bis zu den Knöcheln im Moor. Sein Harnisch ist blank geputzt.','A knight is standing in the fog, ankle-deep in the bog. His armor is polished to a shine.'],
  ['Walram','Halt. Ist hinter Euch noch jemand? ...Gut. Dann ist dieser Abschnitt sauber.','Halt. Is there anyone behind you? ...Good. Then this sector is clean.'],
  ['Walram','Walram, der Reine. Dreiundvierzig Häuser in einer Nacht. Die erste Schattenbrut, ausgemerzt. Man hat mir dafür ein Denkmal gebaut.','Walram the Pure. Forty-three houses in one night. The first brood of shadows, wiped out. They built me a monument for it.'],
  ['K','Ich kenne es, Herr. Ich habe als Novize davor gebetet.','I know it, sir. I prayed before it as a novice.',()=>!!S.seal],
  ['K','Ich kenne es. Ich habe davor gebetet. Das tut mir heute leid.','I know it. I prayed before it. I regret that now.',()=>!S.seal],
  ['Walram','Dann wisst Ihr, was Haltung ist.','Then you know what bearing is.']],
 ehwalram_wieder:[['Walram','Halt. Ist hinter Euch noch jemand? ...Ach, Ihr. Abschnitt sauber.','Halt. Is there anyone behind you? ...Oh, you. Sector clean.']],
 ehwalram_riss:[['Walram','Euer Siegel hat ja Sprünge. Meins war immer ganz. Immer. Das hat man mir bestätigt.','Your seal is cracked. Mine was always whole. Always. I have that in writing.',()=>!!S.seal],
  ['Walram','Wo ist Euer Siegel? Meins war immer ganz. Das hat man mir bestätigt.','Where is your seal? Mine was always whole. I have that in writing.',()=>!S.seal],
  ['K','Und was habt Ihr darin gesehen?','And what did you see through it?']],
 ehwalram_weg:[['Walram','Weitermachen.','Carry on.']],
 ehwalram_2:[['Walram','Gesehen? Menschen.','See? People.'],
  ['','Er sagt es so, wie andere vom Wetter sprechen.','He says it the way others talk about the weather.'],
  ['Walram','Keinen einzigen Schatten. Leute im Nachthemd. Also war das Siegel kaputt. So etwas kommt vor.','Not a single shadow. Folk in their nightshirts. So the seal was broken. These things happen.'],
  ['K','Und Ihr habt trotzdem weitergemacht.','And you went on anyway.'],
  ['Walram','Ich hatte einen Befehl. Ein Siegel kann sich irren. Ein Befehl nicht.','I had an order. A seal can be mistaken. An order cannot.'],
  ['K','Es war nicht kaputt.','It wasn’t broken.'],
  ['','Es wird sehr still im Moor.','The bog goes very quiet.'],
  ['Walram','Das nehmt Ihr zurück.','You will take that back.']],
 ehwalram_flieh:[['Walram','Geht nur. Ich laufe niemandem nach. Das haben sie damals auch gedacht.','Go, then. I don’t chase anyone. That’s what they thought, too.']],
 ehwalram_wut:[['Walram','Da seid Ihr wieder. Nehmt Ihr es zurück?','You’re back. Do you take it back?'],['K','Nein.','No.']],
 ehwalram_aus:[['','Kael liegt im Schlamm. Walram hat sich schon wieder umgedreht.','Kael is lying in the mud. Walram has already turned his back.'],
  ['Walram','Abschnitt sauber.','Sector clean.']],
 ehwalram_3:[['','Walram sitzt im Moor. Sein Schwert ist im Schlamm versunken, und er sucht es nicht.','Walram is sitting in the bog. His sword has sunk into the mud, and he isn’t looking for it.'],
  ['Walram','Beim ersten Haus hat mir eine Frau die Tür aufgehalten. Sie dachte, ich komme helfen.','At the first house, a woman held the door open for me. She thought I had come to help.'],
  ['Walram','Es war nicht kaputt. Oder?','It wasn’t broken. Was it?']],
 ehwalram_h:[['Walram','Ja. Genau so war es. Danke.','Yes. That’s exactly how it was. Thank you.'],
  ['','Er steht auf, wischt den Harnisch ab und stellt sich zurück auf seinen Posten.','He gets up, wipes down his armor and returns to his post.'],
  ['Walram','Abschnitt sauber.','Sector clean.'],
  ['','Einen Handschuh hat er liegen lassen. Er ist so blank, dass Kael sich darin sieht.','He has left a gauntlet behind. It is so polished that Kael can see {his|her} own face in it.']],
 ehwalram_w:[['Walram','Dreiundvierzig Häuser.','Forty-three houses.'],
  ['Walram','Sagt es bitte noch einmal. Es hat mir nie jemand gesagt.','Please say it again. No one ever told me.'],
  ['K','Es waren Menschen.','They were people.'],
  ['','Er nickt. Dann geht er los, von einer Stelle im Nebel zur nächsten, und klopft an Türen, die es nicht mehr gibt. Er wartet jedes Mal.','He nods. Then he sets off, from one spot in the fog to the next, and knocks on doors that are no longer there. Each time, he waits.'],
  ['','Bei der dreiundvierzigsten macht jemand auf. Im Schilf liegt ein Handschuh.','At the forty-third, somebody opens. A gauntlet is lying in the reeds.']],
 ehwalram_nach2:[['Walram','Abschnitt sauber. Abschnitt sauber. ...Habt Ihr das auch gehört? Da klopft jemand.','Sector clean. Sector clean. ...Did you hear that, too? Someone is knocking.']],

 ehisolde_1:[['','Auf dem Platz von Kessel geht eine Ritterin auf und ab. Sie sieht geradeaus. Nur geradeaus.','A knight is walking up and down the square of Kessel. She looks straight ahead. Only ever straight ahead.'],
  ['Isolde','Isolde, die Unbeirrte. Verzeiht, dass ich Euch nicht ansehe. Ich sehe niemanden an.','Isolde the Unwavering. Forgive me for not looking at you. I don’t look at anyone.'],
  ['Isolde','Zehn Jahre im Dienst des Lichts und nicht ein Zweifel. Das steht auf meinem Sockel.','Ten years in the service of the Light, and not a single doubt. It says so on my pedestal.'],
  ['K','Nie? Nicht ein einziges Mal?','Never? Not even once?'],
  ['Isolde','Ich habe jedenfalls nicht nachgesehen.','Well, I never checked.']],
 ehisolde_wieder:[['Isolde','Ihr geht wieder neben mir her. Das macht sonst keiner. Die meisten gehen mir aus dem Weg.','You’re walking beside me again. Nobody else does. Most people get out of my way.']],
 ehisolde_riss:[['','Beim nächsten Schritt knistert es unter Kaels Hemd. Isolde bleibt stehen.','At the next step, something crackles beneath Kael’s shirt. Isolde stops.',()=>!!S.seal],
  ['Isolde','Das Geräusch kenne ich. Man gewöhnt sich an, lauter zu reden.','I know that sound. You get into the habit of talking louder.',()=>!!S.seal],
  ['Isolde','Euer Schritt ist leichter als meiner. Ihr tragt keins mehr, nicht wahr?','Your step is lighter than mine. You don’t wear one anymore, do you?',()=>!S.seal]],
 ehisolde_weg:[['Isolde','Geradeaus. Immer geradeaus. Dann kann nichts passieren.','Straight ahead. Always straight ahead. Then nothing can go wrong.']],
 ehisolde_2:[['','Sie nimmt die Hand von der Brust. Es dauert lange. Die Finger haben sich an die Stelle gewöhnt.','She takes her hand from her chest. It takes a while. Her fingers have grown used to the spot.'],
  ['','Ihr Siegel besteht fast nur noch aus Rissen.','Her seal is almost nothing but cracks.'],
  ['Isolde','Einundzwanzig. Ich habe sie gezählt, abends, mit dem Daumen.','Twenty-one. I used to count them at night, with my thumb.'],
  ['K','Und was kommt nach dem letzten?','And what comes after the last one?'],
  ['Isolde','Das wollte ich nicht wissen. Ich habe ein Tuch darübergebunden und bin geradeaus gegangen. Nie nach unten sehen. Nie zur Seite.','I didn’t want to know. I tied a cloth over it and walked straight ahead. Never look down. Never look to the side.'],
  ['Isolde','Hier auf dem Platz war ein Brunnen. Er stand offen.','There was a well here, in the square. It was open.'],
  ['Brann','Als Kinder durften wir nicht an den Brunnen. Keiner hat uns gesagt, warum.','As kids we weren’t allowed near the well. Nobody ever told us why.',()=>has('brann')],
  ['Isolde','Im Lied ist es eine Schlacht. Also, was sagt Ihr? War ich unbeirrt?','In the song it’s a battle. So, what do you say? Was I unwavering?']],
 ehisolde_h:[['Isolde','Bis zuletzt. Das klingt gut.','To the very last. That sounds good.'],
  ['','Sie legt die Hand zurück auf die Brust und geht weiter. Etwas Weiches fällt zu Boden.','She puts her hand back on her chest and walks on. Something soft falls to the ground.'],
  ['Isolde','Was war das? ...Nein. Sagt es mir nicht.','What was that? ...No. Don’t tell me.']],
 ehisolde_w:[['Isolde','Ja.','Yes.'],
  ['','Sie sieht nach unten. Dann zur Seite. Zum ersten Mal seit dreißig Jahren sieht sie jemanden an.','She looks down. Then to the side. For the first time in thirty years, she looks at someone.'],
  ['Isolde','Ach. Ihr seid ja noch so jung.','Oh. You’re so young.'],
  ['Isolde','Hört nicht bei einundzwanzig auf.','Don’t stop at twenty-one.'],
  ['','Ihr Siegel springt, ganz leise. Eine Scherbe bleibt in der Asche liegen.','Her seal breaks, very softly. One shard is left lying in the ash.']],
 ehisolde_nach2:[['Isolde','Geradeaus. Immer geradeaus. Ist vor mir etwas? ...Nein. Sagt es mir nicht.','Straight ahead. Always straight ahead. Is there something in front of me? ...No. Don’t tell me.']],

 ehrainald_1:[['','Auf der Lichtung lehnt ein junger Ritter an der Luft. Früher stand dort wohl ein Baum. In seiner Brust stecken drei Bolzen.','In the clearing, a young knight is leaning against thin air. There must have been a tree there once. Three bolts are sticking out of his chest.'],
  ['Rainald','He, dich kenne ich! Aurenhall, am Tor. Du hattest ein Holzschwert, das war länger als du.','Hey, I know you! Aurenhall, by the gate. You had a wooden sword that was taller than you were.'],
  ['K','Ihr habt mir zugewinkt.','You waved to me.'],
  ['Rainald','Na sicher. Wofür hat man denn zwei Hände?','Of course I did. What else is the other hand for?'],
  ['Rainald','Also, das Lied: Rainald, der Treue, allein gegen vierzig Schatten. Es ist ein gutes Lied. Ich komme sehr gut darin weg.','So, the song: Rainald the Loyal, alone against forty shadows. It’s a good song. I come out of it very well.']],
 ehrainald_wieder:[['Rainald','Da ist ja mein Holzschwert! Komm, setz dich. Pass auf die Bolzen auf.','There’s my wooden sword! Come, sit down. Mind the bolts.']],
 ehrainald_riss:[['','Kael sieht auf die Bolzen. An jedem Schaft ist ein weißer Ring.','Kael looks at the bolts. There is a white ring on every shaft.'],
  ['Rainald','Du hast genauer hingesehen als die meisten. Dann lassen wir das Lied weg.','You’ve looked more closely than most. Let’s skip the song, then.']],
 ehrainald_weg:[['Rainald','Mach’s gut! Und lass dir ein kürzeres Schwert geben.','Take care! And have them give you a shorter sword.']],
 ehrainald_2:[['Rainald','Ordensbolzen. Der weiße Ring, siehst du? Den macht sonst keiner.','Order bolts. See the white ring? Nobody else makes them.'],
  ['Rainald','Ich hatte das Siegel abgenommen. Nur kurz, weil es juckte. Und die vierzig Schatten waren auf einmal vierzig Leute mit Decken und Kochtöpfen.','I had taken the seal off. Just for a moment, because it itched. And all at once the forty shadows were forty people with blankets and cooking pots.'],
  ['Rainald','Da habe ich mich umgedreht und vor sie gestellt. Mehr war es gar nicht. Eine halbe Drehung.','So I turned around and stood in front of them. That’s all it was, really. Half a turn.'],
  ['K','Eure eigenen Männer haben geschossen.','Your own men shot you.'],
  ['Rainald','Sie haben geweint dabei. Das steht auch nicht im Lied.','They wept while they did it. That isn’t in the song either.'],
  ['Cassian','Im Unterricht hieß es, die Schatten hätten sehr gut gezielt.','In our lessons, they told us the shadows had very good aim.',()=>has('cassian')],
  ['Rainald','Was erzählst du in Aurenhall, wenn dich ein Kind nach mir fragt?','What will you say in Aurenhall, when a child asks you about me?']],
 ehrainald_h:[['Rainald','Na gut. Den Kindern gefällt es so auch besser.','All right. The children like it better that way, too.'],
  ['','Er winkt, wie man jemandem winkt, der schon fast weg ist.','He waves, the way you wave to someone who is almost gone.'],
  ['Rainald','Nimm den Mantel. Sie haben ihn rot gefärbt, damit man die Löcher nicht sieht.','Take the cloak. They dyed it red so the holes wouldn’t show.']],
 ehrainald_w:[['Rainald','Das wird dir dort keiner danken.','Nobody there will thank you for it.'],
  ['Rainald','Mach es trotzdem. Und wenn du einmal vor jemandem stehst und nicht weiterweißt: Es ist wirklich nur eine halbe Drehung.','Do it anyway. And if you ever find yourself standing before someone and don’t know what to do: it really is only half a turn.'],
  ['','Er stößt sich von dem Baum ab, der nicht mehr da ist, und winkt. Kael winkt zurück.','He pushes himself off the tree that is no longer there, and waves. Kael waves back.'],
  ['','Ein grauer Mantel bleibt liegen. Er hat drei Löcher.','A gray cloak is left behind. There are three holes in it.']],
 ehrainald_nach2:[['Rainald','Allein gegen vierzig Schatten! ...Inzwischen glaube ich es fast selbst.','Alone against forty shadows! ...By now I almost believe it myself.']],

 ehAlle:[['','Weit weg, in einem kleinen Raum voller Kalk, rutscht ein Tuch zu Boden. Kael weiß nicht, woher {er|sie} das weiß.','Far away, in a small room full of lime, a cloth slips to the floor. Kael has no idea how {he|she} knows.']],
 ehTuch:[['','Das Tuch liegt am Boden. Auf dem fünften Sockel steht schon jemand.','The cloth is on the floor. Someone is already standing on the fifth pedestal.'],
  ['','Es ist Kael. Das Kinn ist etwas zu kühn geraten.','It is Kael. The chin has turned out a little too bold.'],
  ['','„Kael, das Licht von Aurenhall. Gefallen im Jahr 812 im Kampf gegen die Schatten.“','“Kael, the Light of Aurenhall. Fell in the year 812, fighting the shadows.”'],
  ['K','Achthundertzwölf.','Eight hundred and twelve.'],
  ['Cassian','Das ist bestimmt ein Schreibfehler. Bestimmt.','I’m sure it’s a slip of the chisel. I’m sure.',()=>has('cassian')],
  ['Steinmetz Hartwin','Oh. Das solltet Ihr noch nicht sehen. Der König hat sie bestellt. Er sagt, ein Held ist erst fertig, wenn hinten eine Zahl steht.','Oh. You weren’t meant to see that yet. The King ordered it. He says a hero isn’t finished until there’s a date at the end.',()=>ehHartwin()],
  ['Lyra','Kael. Wir gehen jetzt.','Kael. We’re leaving now.',()=>has('lyra')]],
 ehTuch2:[['','Hinter Kael stehen vier Gestalten aus Stein, die ihre Zahl schon haben.','Behind Kael stand four figures of stone who already have their date.'],
  ['','Jemand legt {ihm|ihr} eine Hand auf die Schulter. Sie ist kalt. Dann noch eine. Dann noch zwei.','Someone lays a hand on {his|her} shoulder. It is cold. Then another. Then two more.']],
 ehTuchNach:[['','„Gefallen im Jahr 812.“ Die Zahl ist sehr sauber gemeißelt.','“Fell in the year 812.” The date is very neatly carved.'],
  ['K','Dieses Jahr ist noch nicht zu Ende.','This year isn’t over yet.',()=>!S.seal],
  ['K','Man wird sich vermeißelt haben.','Someone must have slipped with the chisel.',()=>!!S.seal]],

 ehDom:[['','Im Seitenschiff wird es kalt. Die Kerzen brennen blau.','The side aisle turns cold. The candles burn blue.']],
 ehDom_alrun:[['Alrun','Ich habe diesmal nicht weggesehen. Die Zellen unter euch sind offen, und jemand zeigt ihnen den Weg.','I didn’t look away this time. The cells beneath you are open, and someone is showing them the way.']],
 ehDom_walram:[['Walram','Ich habe angeklopft. Und gewartet, bis jemand aufmacht.','I knocked. And I waited until someone opened.']],
 ehDom_isolde:[['Isolde','Ich sehe alles. Es ist furchtbar. Geht weiter.','I can see everything. It’s terrible. Keep going.']],
 ehDom_rainald:[['Rainald','Du weißt ja jetzt, wie das geht, Holzschwert. Eine halbe Drehung. Wir stehen hinter dir.','You know how it’s done now, wooden sword. Half a turn. We’re right behind you.']],
 ehDomEnde:[['','Dann brennen die Kerzen wieder gelb. Niemand friert, und niemand ist mehr müde.','Then the candles burn yellow again. No one is cold, and no one is tired anymore.']],
 ehDomLeer:[['','Vier Helden könnten jetzt helfen. Kael hat ihnen gesagt, dass sie schon alles getan haben.','Four heroes could help right now. Kael told them they had already done everything.']]
});
wrEN({'Halle der Helden':'Hall of Heroes','Steinmetz Hartwin':'Hartwin the Stonemason',
  '„Was ist wirklich geschehen?“':'“What really happened?”','„Was habt Ihr damals gesehen?“':'“What did you see back then?”','„Zeigt mir Euer Siegel.“':'“Show me your seal.”','„Wer hat geschossen?“':'“Who shot you?”','Sich verneigen und gehen':'Bow and leave',
  '„Dass Ihr das Licht gebracht habt.“':'“That you brought the Light.”','„Dass Ihr geschwiegen habt.“':'“That you kept silent.”','„Ihr habt Eure Pflicht getan.“':'“You did your duty.”','„Nein. Es waren Menschen.“':'“No. They were people.”',
  '„Ja. Bis zuletzt.“':'“Yes. To the very last.”','„Ihr hattet Angst.“':'“You were afraid.”','„Dass Ihr als Held gefallen seid.“':'“That you died a hero.”','„Dass der Orden Euch erschossen hat.“':'“That the Order shot you.”',
  'Walram zieht sein Schwert. Kämpfen?':'Walram draws his sword. Fight?','Kämpfen':'Fight','Zurückweichen':'Back away','Walram, der Reine, hebt sein Schwert!':'Walram the Pure raises his sword!',
  'Ein Gedenkstein für Alrun. Der Schnee davor ist zertreten. Nachts scheint hier jemand zu stehen.':'A memorial stone for Alrun. The snow in front of it is trampled. Someone seems to stand here at night.',
  'Ein Gedenkstein für Walram. Jemand hält ihn blank. Nachts scheint hier jemand Wache zu stehen.':'A memorial stone for Walram. Someone keeps it polished. Someone seems to stand guard here at night.',
  'Ein Gedenkstein für Isolde. Davor führt eine Spur schnurgerade durch die Asche, hin und zurück.':'A memorial stone for Isolde. In front of it, a trail runs dead straight through the ash, there and back.',
  'Ein Gedenkstein für Rainald. Kinder haben Holzschwerter danebengelegt. Nachts scheint hier jemand zu lehnen.':'A memorial stone for Rainald. Children have left wooden swords beside it. Someone seems to lean here at night.',
  'Der Stein steht noch. Es wartet niemand mehr daneben. Jemand hat eine Blume hingelegt.':'The stone is still there. No one waits beside it anymore. Someone has left a flower.',
  'Sieh dir in der Halle der Helden die Inschriften der vier Statuen an.':'Read the inscriptions on the four statues in the Hall of Heroes.','In der Sonnenburg, links neben der Kathedrale, steht das Haus mit der goldenen Sonne offen.':'At Sunhold Castle, the house with the golden sun stands open, just left of the cathedral.',
  'Alrun, die Erste: nachts auf dem Bergpass, beim Sternenturm.':'Alrun the First: at night on the mountain pass, by the Star Tower.','Walram, der Reine: nachts im Irrmoor, am trockenen Ufer im Westen.':'Walram the Pure: at night in the bog, on the dry bank in the west.',
  'Isolde, die Unbeirrte: auf dem Platz der Ruinen von Kessel.':'Isolde the Unwavering: in the square of the ruins of Kessel.','Rainald, der Treue: nachts im Nebelwald, auf der Lichtung im Osten.':'Rainald the Loyal: at night in the Mistwood, in the eastern clearing.',
  'In der Halle der Helden ist ein Tuch zu Boden gefallen. Sieh nach dem fünften Sockel.':'A cloth has fallen in the Hall of Heroes. See to the fifth pedestal.',
  'Die vor mir':'Those Before Me','Einmal je Kampf stehen die früheren Träger der Gruppe bei: Sie heilen, schützen und treffen alle Gegner.':'Once per battle, the former bearers stand with the party: they heal, protect, and strike all enemies.','Kael lernt „Die vor mir“!':'Kael learns “Those Before Me”!','Sie stehen nur einmal auf.':'They rise only once.',
  'Vier, die lange vor mir ein Siegel trugen. Ich habe ihre Lieder gelernt, bevor ich lesen konnte. Es ist eine Ehre, in dieser Reihe zu stehen.':'Four who wore a seal long before me. I learned their songs before I could read. It is an honor to stand in that line.',
  'Die Helden aus der Halle stehen nachts noch herum. Niemand hat je um sie geweint, sagt der Steinmetz. Warum sollte man? Sie haben doch gesiegt.':'The heroes from the hall still linger at night. Nobody ever wept for them, the stonemason says. Why would they? They won, after all.',
  'Eine hat geschwiegen, einer hat nicht hingesehen, als er es sah, eine wollte es nicht wissen. Und einer hat sich umgedreht. Ich weiß nicht, wer von ihnen ich bin.':'One kept silent, one saw and struck all the same, one didn’t want to know. And one turned around. I don’t know which of them I am.',
  'Sie hatten meine Statue schon fertig, mit Jahr. Alle vor mir hielten sich für die Guten. Jeder hätte aufhören können. Einer hat es getan.':'They had my statue finished already, with the date. Everyone before me thought they were the good ones. Any of them could have stopped. One did.',
  'Vier Lieder':'Four Songs','Hör dir an, was die vier früheren Träger des Siegels wirklich erlebt haben.':'Hear what truly happened to the four former bearers of the seal.','Blumen in der Halle':'Flowers in the Hall','Sag allen vier Geistern die Wahrheit.':'Tell all four ghosts the truth.'
});

/* ---------- Ablauf ---------- */
const EH_FRAGE={alrun:'„Was ist wirklich geschehen?“',walram:'„Was habt Ihr damals gesehen?“',isolde:'„Zeigt mir Euer Siegel.“',rainald:'„Wer hat geschossen?“'};
const EH_WAHL={alrun:['„Dass Ihr das Licht gebracht habt.“','„Dass Ihr geschwiegen habt.“'],walram:['„Ihr habt Eure Pflicht getan.“','„Nein. Es waren Menschen.“'],isolde:['„Ja. Bis zuletzt.“','„Ihr hattet Angst.“'],rainald:['„Dass Ihr als Held gefallen seid.“','„Dass der Orden Euch erschossen hat.“']};
const EH_STEIN={alrun:'Ein Gedenkstein für Alrun. Der Schnee davor ist zertreten. Nachts scheint hier jemand zu stehen.',walram:'Ein Gedenkstein für Walram. Jemand hält ihn blank. Nachts scheint hier jemand Wache zu stehen.',isolde:'Ein Gedenkstein für Isolde. Davor führt eine Spur schnurgerade durch die Asche, hin und zurück.',rainald:'Ein Gedenkstein für Rainald. Kinder haben Holzschwerter danebengelegt. Nachts scheint hier jemand zu lehnen.'};
let ehWahr='';// wer gerade in seinen wirklichen Farben dasteht
function ehFarbe(id){const n=id||ehWahr;ehWahr=id;if(n)PORT[EH[n].n]='eh'+n+(id?'w':'')}
const ehWach=id=>ehSt(id)<3&&isNight();
async function ehGeist(id){
  const f=S.flags,k='eh'+id;
  if(ehSt(id)===2)return sz(k+'_nach2');
  try{
    if(id==='walram'&&f.eh_wkampf)return f.eh_wkampf===2?await ehWahl(id):(await sz('ehwalram_wut'),await ehKampf());
    if(!ehSt(id)){await sz(k+'_1');f['eh_'+id]=1;save()}else await sz(k+'_wieder');
    if(ehSieht(id))await sz(k+'_riss');
    else if(await ask('...',[EH_FRAGE[id],'Sich verneigen und gehen'],EH[id].n)!==0)return await sz(k+'_weg');
    ehFarbe(id);sfx('heal');
    await sz(k+'_2');
    if(id==='isolde')await addRiss('isolde');
    if(id==='walram'){ehFarbe('');f.eh_wkampf=1;save();return await ehKampf()}
    await ehWahl(id);
  }finally{ehFarbe('')}
}
async function ehKampf(){
  if(await ask('Walram zieht sein Schwert. Kämpfen?',['Kämpfen','Zurückweichen'])!==0)return sz('ehwalram_flieh');
  const r=await battle(['ehwalram'],{boss:1,noFlee:1,safe:1,intro:'Walram, der Reine, hebt sein Schwert!'});
  if(r!=='win'){for(const m of S.party)m.hp=Math.max(m.hp,Math.ceil(stats(m).mhp*.3));await sz('ehwalram_aus');return save()}
  S.flags.eh_wkampf=2;save();await ehWahl('walram');
}
async function ehWahl(id){
  const k='eh'+id;ehFarbe(id);if(id==='walram')await sz('ehwalram_3');
  const w=await ask('...',EH_WAHL[id],EH[id].n)===1;// Abbrechen heißt: beim Lied bleiben
  if(!w)ehFarbe('');
  await sz(k+(w?'_w':'_h'));S.flags['eh_'+id]=w?3:2;ehFarbe('');
  await gainGear(k+(w?'_w':'_h'),'Gefunden');save();
  if(ehFertig()&&!S.flags.eh_tuch)await sz('ehAlle');achCheck();
}
const ehHartwin=()=>S.chap<4&&!S.flags.route;
async function ehTor(){const f=S.flags;await go('heldenhalle',9,11);S.dir=0;if(!f.eh_halle){f.eh_halle=1;await sz('ehHalle');save()}}
async function ehStatue(id){S.flags['eh_s_'+id]=1;await sz('ehI_'+id);save()}
async function ehSockelTalk(){
  const f=S.flags;if(f.eh_tuch)return sz('ehTuchNach');if(!ehFertig())return sz('ehSockel');
  f.eh_tuch=1;await sz('ehTuch');await addRiss('sockel');await sz('ehTuch2');
  sfx('lvl');toast('Kael lernt „Die vor mir“!');achCheck();save()}
async function ehHartwinTalk(){const f=S.flags;if(!f.eh_hart){f.eh_hart=1;save();return sz('ehHartwin1')}return sz(f.eh_tuch?'ehHartwin4':ehFrei().length?'ehHartwin3':'ehHartwin2')}
let ehDomZeig=null;// die freien Geister, während sie in der Kathedrale stehen
{const alt=fraktionEnts;fraktionEnts=function(){
  const a=alt();
  if(ehDomZeig&&S.map==='dom')for(const e of ehDomZeig){a.push({...e,prop:'ehgeist',links:e.x>S.x?1:0,alpha:.86});}
  // Das Haus steht immer da, betreten kann man es erst ab Kapitel 2. Die Felder dahinter sind Mauer
  if(S.map==='burg'){const offen=ehDa(),drin=S.x>6&&S.x<10&&S.y>1&&S.y<5;a.push({id:'ehtor',x:8,y:4,prop:'ehtor',ortsname:offen?'Halle der Helden':'',talk:offen?ehTor:()=>Nar('Die Tür mit der goldenen Sonne ist zu. Dahinter klopft jemand auf Stein.')});
    if(!drin)for(let x=7;x<10;x++)for(let y=2;y<5;y++)if(x!==8||y!==4)a.push({id:'ehmauer'+x+y,x,y,spot:1,talk:()=>Nar('Heller Stein, glatt geschliffen. Die Tür ist vorn in der Mitte.')})}
  if(!ehDa())return a;
  const p=(id,x,y,o)=>{if(!(S.x===x&&S.y===y)&&!a.some(e=>e.x===x&&e.y===y))a.push({id,x,y,...o})};
  if(S.map==='heldenhalle'){
    for(const[id,x]of[['alrun',3],['walram',6],['isolde',13],['rainald',16]])p('ehs_'+id,x,7,{prop:'ehstatue',id_:id,talk:()=>ehStatue(id)});
    p('ehsockel',9,6,{prop:'ehsockel',talk:ehSockelTalk});p('ehsockel2',10,6,{spot:1,talk:ehSockelTalk});
    if(ehHartwin())p('ehhartwin',12,9,{look:'ehhartwin',talk:ehHartwinTalk});
    for(const[x,y]of[[2,10],[17,10],[7,3],[12,3]])p('ehl'+x+y,x,y,{prop:'leuchter',spot:0,talk:()=>Nar('Bienenwachs. Jemand schneidet jeden Tag die Dochte.')});
  }
  else for(const id of EH_IDS){const E=EH[id];if(E.map!==S.map||S.chap<E.ab)continue;
    p('ehg_'+id,...E.stein,{prop:ehWach(id)?'ehwach_'+id:'ehstein',id_:id,talk:()=>Nar(ehSt(id)===3?'Der Stein steht noch. Es wartet niemand mehr daneben. Jemand hat eine Blume hingelegt.':EH_STEIN[id])});
    if(ehWach(id)&&!(S.x===E.x&&S.y===E.y)&&!a.some(e=>e.x===E.x&&e.y===E.y)){const w=ehWahr===id;
      a.push({id:'eh_'+id,x:E.x,y:E.y,prop:'ehgeist',id_:id,mensch:w,links:S.x<E.x?1:0,alpha:w?1:.88+.08*Math.sin(now/700),talk:()=>ehGeist(id)})}}
  return a}}
wrEN({'Die Tür mit der goldenen Sonne ist zu. Dahinter klopft jemand auf Stein.':'The door with the golden sun is shut. Behind it, someone is tapping on stone.','Heller Stein, glatt geschliffen. Die Tür ist vorn in der Mitte.':'Pale stone, polished smooth. The door is at the front, in the middle.','Bienenwachs. Jemand schneidet jeden Tag die Dochte.':'Beeswax. Someone trims the wicks every day.'});
// Nebenziele: erst die Halle, dann die Orte, deren Inschrift Kael gelesen hat, am Ende der fünfte Sockel
const EH_ZIEL={alrun:'Alrun, die Erste: nachts auf dem Bergpass, beim Sternenturm.',walram:'Walram, der Reine: nachts im Irrmoor, am trockenen Ufer im Westen.',isolde:'Isolde, die Unbeirrte: auf dem Platz der Ruinen von Kessel.',rainald:'Rainald, der Treue: nachts im Nebelwald, auf der Lichtung im Osten.'};
{const alt=fqSide;fqSide=function(){const s=alt();if(!ehDa()||S.flags.eh_tuch)return s;const f=S.flags;
  if(!f.eh_halle&&!EH_IDS.some(ehSt)){s.push(nz('ehhalle','In der Sonnenburg, links neben der Kathedrale, steht das Haus mit der goldenen Sonne offen.',{map:'burg',id:'ehtor'}));return s}
  if(ehFertig()){s.push(nz('ehtuch','In der Halle der Helden ist ein Tuch zu Boden gefallen. Sieh nach dem fünften Sockel.',f.eh_halle&&S.map==='heldenhalle'?{map:'heldenhalle',id:'ehsockel'}:{map:'burg',id:'ehtor'}));return s}
  const zu=EH_IDS.find(id=>ehSt(id)<2&&!f['eh_s_'+id]&&!ehSt(id));
  if(zu)s.push(nz('ehlesen','Sieh dir in der Halle der Helden die Inschriften der vier Statuen an.',S.map==='heldenhalle'?{map:'heldenhalle',id:'ehs_'+zu}:{map:'burg',id:'ehtor'}));
  for(const id of EH_IDS)if(ehSt(id)<2&&(f['eh_s_'+id]||ehSt(id))&&S.chap>=EH[id].ab)s.push(nz('eh_'+id,EH_ZIEL[id],{map:EH[id].map,id:'ehg_'+id}));
  return s}}
TB.push({k:'ehelden',w:f=>f.eh_halle||EH_IDS.some(id=>f['eh_'+id]),n:'Halle der Helden',t:[
  'Vier, die lange vor mir ein Siegel trugen. Ich habe ihre Lieder gelernt, bevor ich lesen konnte. Es ist eine Ehre, in dieser Reihe zu stehen.',
  'Die Helden aus der Halle stehen nachts noch herum. Niemand hat je um sie geweint, sagt der Steinmetz. Warum sollte man? Sie haben doch gesiegt.',
  'Eine hat geschwiegen, einer hat nicht hingesehen, als er es sah, eine wollte es nicht wissen. Und einer hat sich umgedreht. Ich weiß nicht, wer von ihnen ich bin.',
  'Sie hatten meine Statue schon fertig, mit Jahr. Alle vor mir hielten sich für die Guten. Jeder hätte aufhören können. Einer hat es getan.']});
ACH.push({id:'ehelden',n:'Vier Lieder',d:'Hör dir an, was die vier früheren Träger des Siegels wirklich erlebt haben.',t:()=>ehFertig()},
  {id:'ehblumen',n:'Blumen in der Halle',d:'Sag allen vier Geistern die Wahrheit.',t:()=>ehFrei().length===4});

/* ---------- Auftritt in der Kathedrale ---------- */
async function ehDom(){
  const da=ehFrei();if(!da.length){if(ehFertig())await sz('ehDomLeer');return}
  const M=MAPS.dom,zu=new Set(ents().map(e=>e.x+','+e.y)),pl=[];
  // links und rechts von Kael, mit Abstand: Die Geister sind groß und dürfen einander nicht verdecken
  const felder=[];for(let b=-2;b<=2;b++)for(let a=-6;a<=6;a++)if(a)felder.push([a,b,Math.abs(a)+Math.abs(b)*1.6]);felder.sort((p,q)=>p[2]-q[2]);
  for(const eng of[0,1])for(const[a,b]of felder){const x=S.x+a,y=S.y+b;if(pl.length<da.length&&M.rows[y]&&M.rows[y][x]&&!SOLID.has(tileAt(M,x,y))&&!zu.has(x+','+y)&&!pl.some(q=>Math.abs(q[0]-x)<(eng?1:2)&&Math.abs(q[1]-y)<(eng?1:3)))pl.push([x,y])}
  ehDomZeig=da.slice(0,pl.length).map((id,i)=>({id:'ehd_'+id,id_:id,x:pl[i][0],y:pl[i][1]}));
  try{await sz('ehDom');for(const id of da)await sz('ehDom_'+id);await sz('ehDomEnde')}finally{ehDomZeig=null}
  healAll();save();
}
{const alt=domHelfer;domHelfer=async function(){const neu=!S.flags.domHilfe;await alt();if(neu)await ehDom()}}

/* ---------- „Die vor mir“ ---------- */
SK.dievormir={n:'Die vor mir',mp:12,t:'party',d:'Einmal je Kampf stehen die früheren Träger der Gruppe bei: Sie heilen, schützen und treffen alle Gegner.'};
SK_ART.hilfe.push('dievormir');
{const alt=skillsOf;skillsOf=function(m){const ks=alt(m);if(m&&m.id==='kael'&&!m.wolfG&&!m.vampG&&S&&S.flags&&S.flags.eh_tuch)ks.push('dievormir');return ks}}
{const alt=technikReiter;technikReiter=function(m,ks){const R=alt(m,ks);if(B&&B.ehRief)for(const r of R)r.ks.forEach((k,i)=>{if(k==='dievormir')r.items[i].dis=true});return R}}
{const alt=doCmd;doCmd=async function(u,c){
  if(c&&c.type==='sk'&&c.k==='dievormir'&&B.ehRief)return bmsg('Sie stehen nur einmal auf.',800);
  return alt(u,c)}}
HK_PSK.dievormir=async function(u){const ts=aliveEn();B.ehRief=1;await castP(u,'#cfe6ff');
  for(const m of alivePa()){const v=Math.min(m.st.mhp-m.hp,Math.round(m.st.mhp*.3));if(v>0){m.hp+=v;healFx(m,v)}setBuf(m,'def',3);const[x,y]=pC(m);fx(x,y-24,'Abwehr ↑','#cfe6ff');await sleep(80)}
  await sleep(420);for(const t of ts)if(t.hp>0){hurt(t,Math.max(phys(u,t,1.3).d,magi(u,t,1.3)),1,{heavy:1});await sleep(70)}
  await sleep(500);await uncastP(u);quiet();for(const t of ts)await afterHit(t)};
const EH_PLATZ=[['rainald',172,98,'guard'],['walram',156,126,'strike'],['isolde',188,146,'guard'],['alrun',216,176,'cast']];
TK.dievormir={col:'#cfe6ff',z:9,vor(){tkGrund('#0a1430',.62,2600);
    EH_PLATZ.forEach(([id,x,y,pose],i)=>{tkSpaeter(i*130,()=>{tkRing(x,y,26,'#cfe6ff',760,.32,3);sfx('heal')});
      tkBild(2300-i*130,k=>{const a=ulA(k,.18,.28),frei=S.flags['eh_'+id]===3;tkSchein(x,y-22,40,'#a8ccff',a*.4);g.globalCompositeOperation='source-over';g.globalAlpha=a*(frei?.95:.72);g.drawImage(ehbBild(id,{art:'geist',k:.9,kk:1.12,b:110,x:55,h:88,sp:1,w:Math.round(Math.sin(k*9)*4)/4,J:ehbHalt(id,k>.42&&k<.7?pose:'idle')}),Math.round(x-55),Math.round(y-86-EASE.o(ulK(k,0,.25))*4));
        for(let j=0;j<4;j++){const q=(k*2+j*.25)%1;g.globalAlpha=a*(1-q);g.fillStyle='#ffffff';g.fillRect(Math.round(x-10+j*7),Math.round(y-q*50),1,2)}},{warten:i*130})});return 900},
  trifft(t,x,y){const f=eF(t)[1];tkHieb(x,y,-.7,36,'#cfe6ff',5,420);tkHieb(x,y,.6,30,'#ffffff',3,380,90);ulSaeule(x,f-2,10+t.s*3,'#a8ccff','#ffffff',560,.5);tkFunken(x,y,20,['#ffffff','#a8ccff','#6684b2'],{vmax:130,vy:-40,g:0})},
  heilt:(m,x,y)=>tkHeilung(x,y,'#a8ccff','#ffffff')};

/* ---------- Wirkung der Erbstücke ---------- */
const ehTraeger=k=>B&&B.pa.find(m=>m.hp>0&&gwTraegt(m,k));
{const alt=gKampfStart;gKampfStart=async function(){
  for(const[k,b,t,c]of[['ehalrun_h','zauber','Magie ↑','#ffe08a'],['ehrainald_h','atk','Angriff ↑','#ff9a8a']])if(ehTraeger(k))for(const m of alivePa()){setBuf(m,b,3);const[x,y]=pC(m);fx(x,y-22,t,c)}
  return alt()}}
{const alt=roundEnd;roundEnd=async function(){const r=await alt();if(r||!B||!ehTraeger('ehalrun_w'))return r;
  for(const m of alivePa())if(m.hp<m.st.mhp){const v=Math.min(m.st.mhp-m.hp,Math.max(1,Math.round(m.st.mhp*.05)));m.hp+=v;healFx(m,v)}return r}}
{const alt=doCmd;doCmd=async function(u,c){const b=B,vor=b&&b.ehWer;if(b)b.ehWer=u;try{return await alt(u,c)}finally{if(b)b.ehWer=vor}}}
const EH_SCHERBE=.45,EH_MANTEL=1/3;
{const alt=hurt;hurt=function(t,dmg,isEnemy,o={}){
  if(!B||o.poison||!(dmg>0))return alt(t,dmg,isEnemy,o);
  const u=B.ehWer;
  if(isEnemy){
    if(u&&gwTraegt(u,'ehwalram_h')&&!u.ehErst){u.ehErst=B;dmg*=2;const[x,y]=eC(t);fx(x,y-t.s*10-18,'Doppelt!','#eaf6ff',0)}
    if(u&&u.st&&gwTraegt(u,'ehisolde_w'))dmg=Math.max(1,Math.round(dmg*(1+EH_SCHERBE*(1-Math.max(0,u.hp/u.st.mhp)))));
    return alt(t,dmg,isEnemy,o)}
  if(B.runde<=1&&ehTraeger('ehwalram_w'))dmg=Math.max(1,Math.round(dmg/2));
  const m=!o.ehM&&!o.treu&&dmg>2&&ehTraeger('ehrainald_w');
  if(m&&m!==t&&t.hp>0){const h=Math.min(Math.round(dmg*EH_MANTEL),m.hp-1);if(h>0){dmg-=h;alt(m,h,0,{...o,ehM:1,treu:1});if(!B)return}}
  return alt(t,dmg,isEnemy,o)}}
{const alt=battle;battle=async function(ids,o){try{return await alt(ids,o)}finally{if(S&&S.party)for(const m of S.party)delete m.ehErst}}}
wrEN({'Magie ↑':'Magic ↑','Doppelt!':'Double!'});

/* ---------- Walrams Auftritt, zweite Gestalt, angekündigter Angriff ---------- */
ZF_BLEIBT.add('ehwalram');
ZG.ehwalram={mensch:1,lk:{cape:null},c:['#26365a','#a8ccff','#ffffff']};
// Häuser und Riss der zweiten Gestalt malt hdMake gleich darunter
ZG_MENSCH.ehwalram={};
// Er ist fein gemalt und steht darum im Maßstab 1; Füße und Mitte wie bei anderen Bossen in Menschengröße
{const alt=mkEnemy;mkEnemy=function(id,i,n){const e=alt(id,i,n);if(id==='ehwalram'){e.x+=8;e.y+=14}return e}}
/* ---------- Walram fein gemalt im Kampf ----------
   hdMake liefert Streifen auf dem Raster 24 mal 32 (Füße bei y=32), Menschen schauen darin nach links. LK mit ehb:<name> kommt von hier,
   nach bewegung.js und zweitgestalt.js, damit Haltung, Atem und zweite Gestalt aus denselben Gelenken entstehen */
const EHB_HAUS=[[-41,1,17,17],[41,0,17,18],[-24,-9,14,14],[27,-10,14,15]];
{const alt=hdMake;hdMake=function(o){if(!o.ehb)return alt(o);
  const id=o.ehb,z=o.zw||{s:o.sw?1:0,f:0,n:0,h:0},m=p=>({run:'strike',victory:'cast',kneel:'hurt',ko:'hurt'}[p]||p||'idle'),J0=ehbHalt(id,m(o.pose)),J={...(z.v?ehbMisch(ehbHalt(id,m(z.v)),J0,z.k):J0)};
  J.dx=(J.dx||0)+(z.n||0)*14;J.dy=(J.dy||0)-(z.h||0)*10;const B=124,H=100,U=62,wa=o.zgm==='ehwalram';
  const{C}=ehbMal(id,{art:'geist',k:.95,kk:1.12,J,b:B,h:H,x:U,sp:1,w:Math.round(((z.s||0)*2.2-1+(z.f||0))*5)/5,a:(z.s||0)*.8,zu:o.eye==='blink'||o.eye==='closed'||o.eye==='hurt',auf:o.eye==='hurt'||o.pose==='strike',li:[.42,-.66,.62]});
  const P=[],oy=32-(H-2),streif=C=>{for(let y=0;y<H;y++)for(let x=0;x<B;){const c=C[y*B+x];if(!c){x++;continue}let n=1;while(x+n<B&&C[y*B+x+n]===c)n++;P.push([x-U+12,y+oy,n,1,c]);x+=n}};
  // zweite Gestalt: hinter ihm stehen die Häuser, in jedem brennt noch Licht; durch seine Rüstung läuft ein Riss
  if(wa){for(const[x,y,b,h]of EHB_HAUS){const X=12+x,Y=32+y;for(let i=0;i<=b*.6;i++){const q=Math.round(b*.72*(i/(b*.6)));P.push([X-q,Y-h-Math.round(b*.6)+i,q*2+1,1,i<2?'#5a78ac':'#1c2848'])}P.push([X-(b>>1),Y-h,b,h,'#26345a'],[X-(b>>1),Y-h,2,h,'#3a4e80'],[X+(b>>1)-2,Y-h,2,h,'#141c36']);const l=(X+Math.round(z.s||0))%2?'#ffd880':'#ffb850';P.push([X-2,Y-h+4,5,6,l],[X,Y-h+4,1,6,'#6a4a20'])}}
  streif(C);
  if(wa){const d=J.dx||0;let x=10-d,y=-12;for(const[a,b]of[[1,3],[-3,4],[2,3],[-2,4],[3,3],[-1,3]]){const n=Math.max(Math.abs(a),Math.abs(b));for(let i=0;i<n;i++)P.push([Math.round(x+a*i/n),Math.round(y+b*i/n),1,1,i%2?'#ffffff':'#a8ccff',0]);x+=a;y+=b}
    for(const[a,b]of[[-16,-26],[38,-30],[-22,-4],[44,-8]])P.push([a,Math.round(b-(z.s||0)*3),1,2,'#dcefff'])}
  return P}}
BOA_ZEILE.ehwalram=['Dreiundvierzig Häuser in einer Nacht','Forty-Three Houses in One Night'];wrEN({[BOA_ZEILE.ehwalram[0]]:BOA_ZEILE.ehwalram[1]});
// Drei Fenster leuchten im Nebel auf. Eines nach dem anderen geht aus, jedes Mal ist er näher
BOA_SZENE.ehwalram=async function(e,z){const F=[[z.mx-70,z.y-40],[z.mx+58,z.y-46],[z.mx-28,z.y-58]],aus=[0,0,0];
  z.bild(4600,(k,a)=>{g.globalAlpha=a*.72;ulVoll('#060a16');for(let i=0;i<8;i++){g.globalAlpha=a*.16;g.fillStyle='#a8bcdc';g.beginPath();g.ellipse((i*61+now/28)%420-50,40+i*17,70,9,0,0,7);g.fill()}
    F.forEach(([x,y],i)=>{const q=aus[i]?Math.max(0,1-(now-aus[i])/260):1;g.globalAlpha=a;g.fillStyle='#0a0e1c';g.fillRect(x-13,y-10,26,24);ulVieleck([[x-17,y-9],[x,y-25],[x+17,y-9]],'#0a0e1c');if(q>0){tkSchein(x,y+1,24,'#ffc860',a*q*.7);g.globalAlpha=a*q;g.fillStyle='#ffd880';g.fillRect(x-3,y-3,7,8);g.fillStyle='#0a0e1c';g.fillRect(x,y-3,1,8);g.fillRect(x-3,y+1,7,1)}})},1);
  await z.w(700);for(let i=0;i<3;i++){aus[i]=now;boaTon('tritt',.7+i*.15);ulSchnitt(F[i][0],F[i][1],-.8,'#eaf6ff',4);await z.w(430)}
  await z.schemen(620,'#26365a');z.wucht(12,['#eaf6ff','#7e98c4','#26365a']);z.name();await z.pose('strike',460)};
BA_BILD.ehwalram={
  // Das Dorf im Moor bei Nacht. Er zählt, und mit jedem Schwerthieb geht ein Fenster aus
  async 'Haus für Haus'(e,z){const N=9,t0=now,ab=i=>950+i*210,H_=tkRnd(N,i=>[14+i*34,UL_BODEN-2-(i%3)*7,22+i*7%9,18+i*5%8]);
    ulBuehne(4500,['#03060f','#101a34','#2e4468'],['#1c2a34','#060a10'],(k,a)=>{baWolken('#5a7098',a*.35,8,44,64);
      H_.forEach(([x,y,b,h],i)=>{const t=(now-t0)/spdF()-ab(i),q=t<0?1:Math.max(0,1-t/200);g.globalAlpha=a;g.fillStyle='#0a1020';g.fillRect(x-b/2,y-h,b,h+4);ulVieleck([[x-b*.68,y-h+1],[x,y-h-b*.55],[x+b*.68,y-h+1]],'#0a1020');
        if(q>0){tkSchein(x,y-h*.45,b*1.1,'#ffc060',a*q*.6);g.globalAlpha=a*q;g.fillStyle='#ffd880';g.fillRect(x-3,y-h*.62,7,8);g.fillStyle='#0a1020';g.fillRect(x,y-h*.62,1,8)}
        // in der Tür steht jemand
        if(i%2===0&&q>0){g.globalAlpha=a*q;g.fillStyle='#e8f0ff';g.fillRect(x+b*.22,y-7,3,7);g.fillRect(x+b*.22,y-10,3,2)}
        if(t>=0&&t<260){g.globalAlpha=a*(1-t/260);g.strokeStyle='#ffffff';g.lineWidth=3*(1-t/260)+.6;g.beginPath();g.moveTo(x-b,y-h-10);g.lineTo(x+b,y+4);g.stroke()}})});
    e.cast=0;e.pose='wind';await sleep(950);
    for(let i=0;i<N;i++){e.pose=i%2?'wind':'strike';boaTon('schlag',.35+i*.05);shake(3+i*.5,140);await sleep(210)}
    e.pose='strike';await sleep(260);z.ziele.forEach((m,i)=>{const[x,y]=pC(m);tkSpaeter(i*50,()=>{tkHieb(x,y,-.7,44,'#eaf6ff',6,460);tkRing(x,y+16,30,'#a8ccff',520,.32,3)})});
    baEin(z,z.mx,z.my,'#eaf6ff',['#eaf6ff','#7e98c4','#ffffff','#ffd880'],18,'#eaf6ff');await sleep(1100);await baHeim(e)}
};
