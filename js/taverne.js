// Sunseal · Die Taverne „Zum müden Ritter“ in Aurenhall: Karte, Einrichtung, Musik, Gäste, Essen, Gerüchte, Würfelspiel, Gruppentisch
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach rhovan.js, vor klosterleben.js und monsterbuch.js).
// Das Licht dazu steht in js/licht.js.
/* Zustand in S.flags:
     taverne 1 schon einmal da gewesen      tvJunge 1 Kael hat den Küchenjungen in Ruhe gelassen, 2 gemeldet, 3 Jonte hat sich bedankt
     tvg_<id> Gerücht gehört                tvt_<id> Gespräch am Gruppentisch gehört
     tvWim, tvWimK  was Wim in diesem Kapitel schon verloren hat
   S.essen={k:'eintopf'|'braten',n:Kämpfe, die es noch wirkt} */

/* ---------- Karte ---------- */
// Æ Tavernenwand, æ Dielen, œ Teppich
MAPS.taverne={name:'Zum müden Ritter',bg:'stadt',lv:10,rows:[
  'ÆÆÆÆÆÆÆÆÆÆÆÆÆÆÆÆÆÆÆÆ',
  'ÆææææææææææææææææææÆ',
  'ÆææææææææææææææææææÆ',
  'ÆææææææææææææææææææÆ',
  'ÆææææææææææææææææææÆ',
  'ÆææææææææææææææææææÆ',
  'ÆæææææææœœœœœœæææææÆ',
  'ÆæææææææœœœœœœæææææÆ',
  'ÆæææææææœœœœœœæææææÆ',
  'ÆæææææææœœœœœœæææææÆ',
  'ÆæææææææææææææææææÆÆ',
  'ÆæææææææææææææææææÆÆ',
  'ÆæææææææææææææææææÆÆ',
  'ÆÆÆÆÆÆÆÆÆæÆÆÆÆÆÆÆÆÆÆ'].map(r=>r.slice(0,20)),
  exits:[{x:9,y:13,to:'stadt',tx:22,ty:16}]};
ORT_IMMER.add('taverne');
// Eingang: das Haus im Südosten von Aurenhall. Die Tür rückt ein Feld nach links, davor rechts steht weiter die Apothekerin
{const r=MAPS.stadt.rows;r[14]=r[14].slice(0,22)+'DH'+r[14].slice(24);MAPS.stadt.exits.push({x:22,y:15,to:'taverne',tx:9,ty:12})}
SVC_ID.tvschild='g';SVC_ID.tvwirtin='g';

/* ---------- Böden und Wände ---------- */
SOLID.add('Æ');
{
  const R=k=>k.map(lsC),di=R(['#8a5e3a','#966844','#7e5434','#a07048']),df=lsC('#4a2e1c'),fl=lsC('#6a4428');
  lsArt('tavdielen',1,(x,y)=>{const j=Math.floor(y/5),xx=x+(j%3)*13,i=Math.floor(xx/40);if(y-j*5===4||xx-i*40===39)return df;if(lsRausch(x,y,17,811)>.8)return fl;return lsHell(di[lsRnd(i,j,812)*4|0],.94+lsRausch(x*.25,y*3,4,813)*.13)});
  const te=lsC('#8a2436'),td=lsC('#6a1828'),tg=lsC('#d8a040');
  lsArt('tavteppich',2,(x,y)=>{const a=(x+y)%16,b=((x-y)%16+16)%16;return a===8&&b===8?tg:a===8||b===8?td:lsHell(te,.94+.1*lsRnd(x,y,821))});
  const pu=R(['#d8c49c','#ccb68c','#e0cea8']),ba=lsC('#5a3822'),bh=lsC('#8a5c38'),ho=R(['#6e4a2e','#7a5436','#644026']);
  lsArt('tavwand',9,(x,y)=>lsHell(lsC('#3e281a'),.9+.2*lsRausch(x,y,8,831)),
    {hoch:13,ruhig:1,wand:(x,y,t,h)=>x%16<2?(x%16===0?bh:ba):t<2?bh:t>7?t===8?bh:lsHell(ho[lsRnd(x>>2,y>>4,832)*3|0],1.04-.25*t/h):lsHell(pu[lsRnd(x>>1,t,833)*3|0],1.04-.2*t/h),lippe:'#a87848'});
  Object.assign(LS_BODEN,{Æ:'tavwand',æ:'tavdielen',œ:'tavteppich'});
}
{const alt=paint,F={Æ:'#3e281a',æ:'#8a5e3a',œ:'#8a2436'};paint=function(t,ch,v){if(!F[ch])return alt(t,ch,v);t.fillStyle=F[ch];t.fillRect(0,0,16,16)}}

/* ---------- Einrichtung ---------- */
const tvKrug=(R,x,y)=>{R(x,y,6,7,'#1a1020');R(x+1,y+1,4,5,'#a8743a');R(x+1,y+1,1,5,'#d8a860');R(x+1,y,4,2,'#fff6e0');R(x+6,y+2,1,3,'#1a1020')};
Object.assign(ORT_BILD,{
  // Aushängeschild neben der Haustür: ein schlafender Helm und ein Krug
  tvschild(R,x,y){const u=Math.round(Math.sin(now/700));R(x+1,y-13,15,2,'#1a1020');R(x+1,y-13,14,1,'#6a6c7c');R(x+4,y-11,1,3,'#6a6c7c');R(x+12,y-11,1,3,'#6a6c7c');
    R(x+1+u,y-9,15,14,'#1a1020');R(x+2+u,y-8,13,12,'#8a5c34');R(x+2+u,y-8,13,1,'#c89a62');R(x+4+u,y-6,6,7,'#1a1020');R(x+5+u,y-5,4,5,'#c0c6d2');R(x+5+u,y-3,4,1,'#1a1020');R(x+10+u,y-3,4,5,'#1a1020');R(x+11+u,y-2,2,3,'#f0b040');R(x+10+u,y-4,4,2,'#fff6e0')},
  // Tisch, zwei Felder breit. e.v: 0 Krüge, 1 Würfel, 2 Essen
  tvtisch(R,x,y,e){const f=Math.floor(now/170+x)%2;R(x-1,y+13,34,3,'rgba(0,0,0,.35)');for(const a of[3,25]){R(x+a,y+7,5,9,'#1a1020');R(x+a+1,y+7,3,8,'#5e4026')}
    R(x,y-1,32,11,'#1a1020');R(x+1,y,30,7,'#a8743a');R(x+1,y,30,1,'#d8a868');R(x+1,y+3,30,1,'#8e5e30');R(x+1,y+7,30,2,'#6a4426');
    R(x+15,y-5,3,7,'#1a1020');R(x+16,y-4,1,5,'#f4ecd8');R(x+15,y-7-f,3,3+f,'#ffc040');R(x+16,y-6,1,1,'#fff6c0');
    if(e.v===1){for(const[a,b]of[[5,2],[10,0],[22,2]]){R(x+a,y+b,5,5,'#1a1020');R(x+a+1,y+b,3,4,'#f8f4e8');R(x+a+2,y+b+1,1,1,'#9a1628')}R(x+25,y-3,5,6,'#1a1020');R(x+26,y-2,3,4,'#6a4426');for(const a of[19,21,20])R(x+a,y+5-(a%2),2,1,'#ffd34a')}
    else if(e.v===2){R(x+3,y-1,10,6,'#1a1020');R(x+4,y,8,4,'#e8e0d0');R(x+5,y-1,6,3,'#b0682c');R(x+6,y-1,2,1,'#e09a50');R(x+20,y+1,8,4,'#1a1020');R(x+21,y,6,4,'#d8a85c');R(x+22,y,1,3,'#a87430')}
    else{tvKrug(R,x+5,y-4);tvKrug(R,x+22,y-3)}},
  // Theke, sieben Felder breit
  tvtheke(R,x,y){R(x-1,y+14,114,2,'rgba(0,0,0,.4)');R(x-1,y-4,114,19,'#1a1020');R(x,y+1,112,13,'#7a4e2c');for(let i=0;i<7;i++){R(x+i*16+2,y+3,12,9,'#5e3a20');R(x+i*16+3,y+4,10,7,'#8a5c36');R(x+i*16+3,y+4,10,1,'#b07c4a')}
    R(x-1,y-3,114,5,'#b8824a');R(x-1,y-3,114,1,'#e8bc80');R(x-1,y+1,114,1,'#6a4426');
    tvKrug(R,x+8,y-8);tvKrug(R,x+16,y-7);tvKrug(R,x+92,y-8);R(x+30,y-7,9,6,'#1a1020');R(x+31,y-6,7,4,'#c8ccd8');R(x+32,y-7,5,2,'#d8a85c');
    const f=Math.floor(now/170)%2;R(x+60,y-9,4,7,'#1a1020');R(x+61,y-8,2,5,'#f4ecd8');R(x+61,y-11-f,2,3+f,'#ffc040')},
  // Regal an der Wand mit Flaschen und Fässern, fünf Felder breit
  tvregal(R,x,y){R(x-1,y-14,82,29,'#1a1020');R(x,y-13,80,27,'#5e3a20');for(const b of[-3,6])R(x,y+b,80,2,'#a8743a');
    const C=['#5fa86a','#a83a4a','#d8a040','#5a7ab0','#e8dcc0','#8a5ab0'];for(let i=0;i<19;i++){const h=5+(i*7)%3,a=x+3+i*4,b=y-3-h;if(i%7===5)continue;R(a,b,3,h,C[(i*5)%6]);R(a+1,b-2,1,2,'#d8c8a0');R(a,b+1,1,h-2,'rgba(255,255,255,.45)')}
    for(let i=0;i<10;i++){R(x+4+i*7.4,y,5,6,'#1a1020');R(x+5+i*7.4,y+1,3,5,'#c0c6d2');R(x+5+i*7.4,y+1,1,5,'#f0f4fa')}},
  tvleer(){}, // die Theke ist schon als Ganzes gezeichnet
  tvfass(R,x,y){R(x,y+13,17,3,'rgba(0,0,0,.35)');R(x+1,y-4,14,19,'#1a1020');R(x+2,y-3,12,17,'#8a5c34');R(x+3,y-3,3,17,'#b8844c');R(x+10,y-3,1,17,'#5e3c20');for(const b of[-1,9])R(x+2,y+b,12,2,'#5a5c6a');R(x+2,y-3,12,1,'#d8a868');R(x+6,y+4,4,3,'#1a1020');R(x+7,y+5,2,4,'#d8a040')},
  tvpodest(R,x,y){R(x-1,y+2,50,15,'#1a1020');R(x,y+3,48,9,'#a8743a');for(let i=0;i<6;i++)R(x+i*8,y+3,1,9,'#7e5430');R(x,y+3,48,1,'#e0b070');R(x,y+12,48,4,'#6a4426')},
  // Krümel, der Hund am Kamin
  tvhund(R,x,y){const a=Math.round(Math.sin(now/900)),w=Math.floor(now/260)%6===0?1:0;R(x+1,y+12,15,3,'rgba(0,0,0,.35)');R(x+2,y+5-a,12,9+a,'#1a1020');R(x+3,y+6-a,10,7+a,'#b07a40');R(x+4,y+6-a,7,2,'#d8a464');R(x,y+7,7,7,'#1a1020');R(x+1,y+8,5,5,'#c08a4c');R(x+1,y+7,2,3,'#6a4426');R(x+2,y+11,2,1,'#1a1020');R(x,y+11,1,1,'#1a1020');R(x+13,y+8-w*2,3,3,'#1a1020');R(x+14,y+8-w*2,1,2,'#b07a40')}
});

/* ---------- Musik: ein Tanz im Sechsertakt ---------- */
{const alt=mkTracks;mkTracks=function(){
  const TR_=alt(),c=chs('D:6 A:6 G:6 A:6 D:6 Bm:6 G:6 A:6 D:6 G:6 D:6 A:6 Bm:6 G:6 A:6 D:6');
  const lied='F#4:2 A4:1 D5:2 A4:1 C#5:2 A4:1 E4:2 A4:1 B4:2 D5:1 B4:1 A4:1 G4:1 A4:3 E4:2 .:1 F#4:2 A4:1 D5:2 E5:1 F#5:2 D5:1 B4:2 D5:1 E5:1 D5:1 B4:1 G4:2 B4:1 A4:4 .:2 '
    +'D5:1 E5:1 F#5:1 A5:2 F#5:1 G5:2 F#5:1 E5:1 D5:1 B4:1 A4:2 D5:1 F#5:2 D5:1 E5:3 C#5:2 A4:1 B4:2 D5:1 F#5:2 D5:1 G5:1 F#5:1 E5:1 D5:2 B4:1 A4:1 B4:1 C#5:1 E5:2 C#5:1 D5:4 .:2';
  TR_.taverne={bpm:176,loop:1,v:[V('lead',{w:'sawtooth',vol:.026,fx:1,vib:1,cut:1900},sq(lied)),V('lead',{w:'triangle',vol:.1,fx:1},sq(lied)),V('pad',{vol:.01,cut:700,fx:1},padV(c)),
    V('bass',{w:'triangle',vol:.17},bassV(c,'0:3 7:3')),V('arp',{w:'triangle',vol:.05,fx:1},arpV(c,'. 1 2 . 2 1',4)),V('drum',{vol:.3},drV('k..m.hk..m.h'))]};
  return TR_}}

/* ---------- Leute ---------- */
Object.assign(LK,{
  gundel:{hair:'#a8482a',hs:'long',hmid:1,fem:1,skin:'#f0c8a4',a:{t:'robe',c:'#3e6a5a',trim:'#f0e0b8'}},
  elsbeth:{hair:'#e0b050',hs:'braid',fem:1,skin:'#f6d8bc',a:{t:'robe',c:'#a8503a',trim:'#f4ecd8'},w:{t:'korb'}},
  egon:{hair:'#8a8078',hs:'bald',beard:'#8a8078',skin:'#e0a884',a:{t:'leder',c:'#7a5634'},legs:'#3a3a44'},
  trude:{hair:'#d4d0cc',hs:'long',hmid:1,fem:1,skin:'#ecc8a8',a:{t:'robe',c:'#6a4a7a',trim:'#d8c8e0'}},
  lutz:{hair:'#c89048',hs:'short',skin:'#f0c8a0',a:{t:'tunic',c:'#4a5a8a'},legs:'#4a4a5a'},
  bodo:{hair:'#3a2a20',hs:'short',beard:'#3a2a20',skin:'#d8a47c',a:{t:'tunic',c:'#4a5a8a'},legs:'#4a4a5a'},
  alheit:{hair:'#2a2430',hs:'long',fem:1,skin:'#d8a880',a:{t:'robe',c:'#b8862e',trim:'#4a2a5a',sash:'#4a2a5a'}},
  wim:{hair:'#5a3a22',hs:'short',skin:'#ecc49c',a:{t:'tunic',c:'#5a2a4a'},belt:'#e0a92c',legs:'#2a2a34',h:{t:'hut',c:'#3a5a3a'}},
  lienhard:{hair:'#7a4a2a',hs:'long',skin:'#f3d0ae',a:{t:'tunic',c:'#2a6a7a'},cape:'#c8762c',legs:'#5a3a5a',h:{t:'hut',c:'#c8762c'}},
  jonte:{child:1,hair:'#6a4a2a',hs:'short',skin:'#f0c8a0',a:{c:'#b8b09a'},legs:'#5a4a3a'}
});
Object.assign(NF,{
  gundel:{f:'dutt',auge:'klar',iris:'#5a8a4a',alt:1,schuerze:'#f0e4cc',freck:1},elsbeth:{f:'zoepfe',auge:'rund',iris:'#5a90b0',schuerze:'#f4ecd8'},
  egon:{f:'glatze',bart:'voll',auge:'klein',iris:'#6a5a3a',alt:1,breit:2,schuerze:'#5a4028'},trude:{f:'dutt',auge:'weich',iris:'#7a6a9a',alt:2,schal:'#a890b8'},
  lutz:{f:'locken',auge:'rund',iris:'#5a7ab0',freck:1},bodo:{f:'stoppel',bart:'voll',auge:'klein',iris:'#5a4a3a',breit:2},
  alheit:{f:'pferd',auge:'schmal',iris:'#7a5a2a',kette:'#e0b040',spott:1},wim:{f:'glatt',auge:'schmal',iris:'#6a9a4a',hut:'feder',feder:'#e0c040',band:'#e0a92c',stoppel:1,spott:1},
  lienhard:{f:'langm',bart:'spitz',auge:'klar',iris:'#4a8aa0',hut:'feder',feder:'#f0f0e8',band:'#5a2a4a'},jonte:{f:'wirr',auge:'rund',iris:'#6a8a5a',freck:1,schal:'#8a5a4a'}
});
for(const id of['gundel','elsbeth','egon','trude','lutz','bodo','alheit','wim','lienhard','jonte'])nfAnmelden(id);
Object.assign(PORT,{'Wirtin Gundel':'gundel','Würfel-Wim':'wim','Spielmann Lienhard':'lienhard','Jonte':'jonte'});

// Gäste mit eigenen Sätzen je Kapitel (Aufbau wie in orte.js)
SIEDLER.taverne=[
  {id:'tvelsbeth',x:10,y:8,look:'elsbeth',w:2,n:['Schankmagd Elsbeth','Barmaid Elsbeth'],t:{
   2:[['Vorsicht, heiß! ...Oh, {Herr|Herrin} Kael! Setzt Euch, wohin Ihr wollt. Nur nicht neben Wim, sonst ist Euer Gold weg.','Careful, hot! ...Oh, {Sir|Lady} Kael! Sit wherever you like. Just not next to Wim, or your gold will be gone.'],['Vierzig Krüge am Abend und noch keinen fallen gelassen. Na ja. Zwei. Aber der eine war Absicht.','Forty mugs a night and I haven’t dropped one yet. Well. Two. But one of those was on purpose.']],
   3:[['Es kommen immer noch alle her. Sie bestellen nur kleinere Portionen und reden leiser.','Everyone still comes. They just order smaller portions and talk more quietly.'],['Manche Gäste sind einfach nicht wiedergekommen. Ich decke ihren Tisch trotzdem. Reine Gewohnheit.','Some of our regulars just stopped coming. I still set their table. Force of habit.']],
   4:[['Kommt rein, schnell! Wenn einer fragt, seid Ihr {mein Vetter|meine Base} vom Land. {Mein sehr müder Vetter|Meine sehr müde Base}.','Come in, quick! If anyone asks, you’re my cousin from the country. My very tired cousin.']]}},
  {id:'tvegon',x:2,y:5,look:'egon',n:['Fassbinder Egon','Cooper Egon'],t:{
   2:[['Ein gutes Fass hält länger als ein König. Das hat mein Großvater gesagt. Leise.','A good barrel outlasts a king. My grandfather used to say that. Quietly.'],['Der Orden hat zweihundert Fässer bestellt. Für Öl. Wozu braucht man im Sommer so viel Lampenöl?','The Order has ordered two hundred barrels. For oil. Who needs that much lamp oil in summer?']],
   3:[['Früher kam mein Holz aus Weidenau. Der Mann hat nie gehandelt und nie betrogen. Seit dem Feldzug kommt keins mehr.','My wood used to come from Weidenau. That man never haggled and never cheated. Since the campaign there’s been none.'],['Ich baue jetzt kleinere Fässer. Für große ist nichts mehr da, was man hineinfüllen könnte.','I build smaller barrels now. There’s nothing left to fill the big ones with.']],
   4:[['Die zweihundert Fässer. Ich weiß jetzt, wofür das Öl war. Ich habe sie gebaut, {Junge|Mädchen}. Gute Fässer. Dicht bis zum letzten Tropfen.','Those two hundred barrels. I know what the oil was for now. I built them, {lad|lass}. Good barrels. Not one drop ever leaked.']]}},
  {id:'tvtrude',x:5,y:5,look:'trude',n:['Alte Trude','Old Trude'],t:{
   2:[['Ich sitze hier seit einundvierzig Jahren. Drei Wirte habe ich überlebt. Gundel ist die Erste, die kochen kann.','I’ve been sitting here for forty-one years. I’ve outlived three innkeepers. Gundel is the first who can cook.'],['Als Mädchen kannte ich jemanden, der ein Siegel trug. Ein lieber Kerl. Später hat er mich nicht mehr gegrüßt. Als wäre ich gar nicht da.','When I was a girl I knew someone who wore a seal. A sweet boy. Later he stopped saying hello. As if I weren’t even there.']],
   3:[['Siehst du den leeren Stuhl da? Der gehört Josef. Er hat laut gefragt, wo seine Schwester hingekommen ist.','See that empty chair? It’s Josef’s. He asked out loud what had become of his sister.'],['Die Leute flüstern wieder. Das letzte Mal haben sie so geflüstert, als ich jung war. Danach kam nichts Gutes.','People are whispering again. The last time they whispered like this I was young. Nothing good came of it.']],
   4:[['Lass dich ansehen, {Junge|Mädchen}. Ja. Du schaust mir in die Augen. Einundvierzig Jahre habe ich darauf gewartet, dass einer von euch das wieder tut.','Let me look at you, {lad|lass}. Yes. You’re looking me in the eye. Forty-one years I’ve waited for one of you to do that again.']]}},
  {id:'tvlutz',x:2,y:9,look:'lutz',n:['Gardist Lutz','Guardsman Lutz'],t:{
   2:[['Dienstfrei! Bis Mitternacht bin ich kein Gardist, sondern ein Mann mit einem Bier.','Off duty! Until midnight I’m not a guardsman, I’m a man with a beer.'],['Wart Ihr wirklich allein gegen fünf Schatten? Bodo sagt, es waren drei. Bodo ist neidisch.','Did you really take on five shadows by yourself? Bodo says it was three. Bodo is jealous.']],
   3:[['Wir bewachen jetzt den Kornspeicher. Gegen wen? Gegen die Leute, die davor in der Schlange stehen.','We’re guarding the granary now. Against whom? Against the people queuing in front of it.']],
   4:[['Ich habe dienstfrei. Ich sehe nichts, ich höre nichts, und Bodo schläft. Trinkt aus und nehmt die Gasse links.','I’m off duty. I see nothing, I hear nothing, and Bodo’s asleep. Drink up and take the alley on the left.']]}},
  {id:'tvbodo',x:5,y:9,look:'bodo',n:['Gardist Bodo','Guardsman Bodo'],t:{
   2:[['Es waren drei Schatten. Ich habe den Bericht gelesen.','It was three shadows. I read the report.'],['Lutz will Siegelträger werden. Ich nicht. Mein Bruder hat eins bekommen. Er erkennt unseren Hund nicht mehr.','Lutz wants to be a seal bearer. Not me. My brother got one. He doesn’t recognize our dog anymore.']],
   3:[['Ich habe drei Nächte schlecht geschlafen. Gundels Braten hilft. Ein bisschen.','I’ve slept badly for three nights. Gundel’s roast helps. A little.']],
   4:[['*schnarcht sehr laut und sehr absichtlich*','*snores very loudly and very deliberately*'],['...Mein Bruder hat sein Siegel auch abgelegt. Er hat den Hund umarmt. Eine Stunde lang. Geht jetzt. Ich schlafe.','...My brother took his seal off too. He hugged the dog. For an hour. Now go. I’m asleep.']]}},
  {id:'tvalheit',x:13,y:5,look:'alheit',n:['Tuchhändlerin Alheit','Cloth Merchant Alheit'],t:{
   2:[['Weiße Umhänge, Sonnenfahnen, Altartücher. Seit der Orden marschiert, webe ich nur noch in drei Farben. Und werde reich dabei.','White cloaks, sun banners, altar cloths. Since the Order started marching I only weave in three colors. And I’m getting rich.']],
   3:[['Neuerdings bestellen sie graue Decken. Hunderte. Für wen, will mir keiner sagen.','Lately they’ve been ordering gray blankets. Hundreds of them. Nobody will tell me who for.']],
   4:[['Ich habe noch dreihundert Sonnenfahnen auf Lager. Wollt Ihr eine? Man kann prima damit putzen.','I still have three hundred sun banners in stock. Want one? They’re wonderful for cleaning.']]}},
  {id:'tvkapuze',x:1,y:11,look:'kultistin',ab:2,n:['Gast mit Kapuze','Hooded Guest'],t:{
   2:[['Setzt Euch nicht zu mir, {Ritter|Ritterin}. Euer Siegel ist so hell, dass man daneben gar nichts mehr sieht.','Don’t sit with me, knight. Your seal is so bright that nobody can see a thing next to it.']],
   3:[['In dieser Stadt gibt es zwei Arten von Leuten. Die einen warten auf den Morgen. Die anderen haben ausgerechnet, dass keiner mehr kommt.','There are two kinds of people in this city. Some are waiting for the morning. The others have worked out that there won’t be one.']],
   4:[['So sieht also jemand aus, der die Augen aufmacht. Ihr seid blasser, als ich dachte.','So this is what someone looks like when they open their eyes. You’re paler than I expected.']]}}
];
siedlerAnmelden(SIEDLER.taverne);

/* ---------- Szenen: [Sprecher, Deutsch, Englisch], '' = Erzähler ---------- */
const TV={
 rein:[['','Es riecht nach Braten, Bier und nassem Hund. Über der Theke hängt ein alter Helm mit geschlossenem Visier.','It smells of roast meat, beer and wet dog. An old helmet with a closed visor hangs above the bar.'],
  ['Wirtin Gundel','Willkommen im „Müden Ritter“! Hier wird gegessen, getrunken und gelogen. Schwerter bleiben unterm Tisch.','Welcome to the Weary Knight! Here we eat, drink and tell lies. Swords stay under the table.']],
 reinRoute:[['','Es riecht nach Braten, Bier und nassem Hund. Für einen Moment sind alle still. Dann reden alle weiter, etwas lauter als vorher.','It smells of roast meat, beer and wet dog. For a moment everyone goes quiet. Then they all carry on talking, a little louder than before.'],
  ['Wirtin Gundel','Ich habe niemanden hereinkommen sehen. Was darf’s sein, Niemand?','I didn’t see anybody come in. What’ll it be, Nobody?']],
 // Der Küchenjunge
 junge:[['','Hinter der Theke spült ein Schatten Krüge. Er ist so klein, dass er auf einer Kiste steht.','Behind the bar a shadow is washing mugs. It’s so small that it has to stand on a crate.'],
  ['Kael','Wirtin. Hinter Euch steht ein Schatten.','Innkeeper. There’s a shadow standing behind you.'],
  ['Wirtin Gundel','Hinter mir steht Jonte. Er spült, er isst wie drei, und er hat noch nie jemandem etwas getan.','That’s Jonte standing behind me. He washes up, he eats for three, and he’s never hurt anyone.'],
  ['Wirtin Gundel','Bitte, {Herr Ritter|Frau Ritterin}. Trinkt Euer Bier und seht in eine andere Richtung.','Please, {Sir Knight|Lady Knight}. Drink your beer and look the other way.']],
 jungeWeg:[['Kael','...Das Licht hier drin ist schlecht. Ich habe mich wohl geirrt.','...The light is bad in here. I must have been mistaken.'],['','Der Schatten lässt fast einen Krug fallen. Dann spült er weiter, sehr leise.','The shadow almost drops a mug. Then it goes on washing, very quietly.'],['Wirtin Gundel','Danke. Das nächste Bier geht aufs Haus. Und das danach auch.','Thank you. The next beer is on the house. And so is the one after that.']],
 jungeMeld:[['Kael','Lutz! Bodo! Ein Schatten, hinter der Theke!','Lutz! Bodo! A shadow, behind the bar!'],['','Lutz steht sehr langsam auf. Er sieht erst Kael an, dann den Jungen, dann seine Stiefel.','Lutz gets up very slowly. He looks at Kael, then at the boy, then at his boots.'],
  ['Gardist Lutz','Komm, Jonte. Lass den Krug stehen.','Come on, Jonte. Leave the mug.'],['','Die Tür fällt zu. In der Taverne redet lange niemand.','The door falls shut. For a long time nobody in the tavern says a word.'],['Wirtin Gundel','Ihr habt Eure Pflicht getan. Das macht dann vier Gold für das Bier.','You did your duty. That’ll be four gold for the beer.']],
 jungeLeer:[['','Auf der Kiste hinter der Theke steht niemand mehr. Die Krüge stapeln sich bis zur Decke.','Nobody stands on the crate behind the bar anymore. The mugs are piled up to the ceiling.']],
 jungeLeer4:[['','Die Kiste hinter der Theke steht noch da. Jemand hat ein kleines Geschirrtuch darübergelegt, ordentlich gefaltet.','The crate is still there behind the bar. Somebody has laid a small dishcloth over it, neatly folded.'],['Kael','Er war ein Junge. Er hat Krüge gespült.','He was a boy. He was washing mugs.'],['Wirtin Gundel','Ja. Das habe ich Euch damals gesagt.','Yes. That’s what I told you.']],
 jungeDank:[['','Auf der Kiste steht ein Junge mit Sommersprossen. Seine Hände sind ganz schrumpelig vom Spülwasser.','A freckled boy is standing on the crate. His hands are all wrinkled from the dishwater.'],
  ['Jonte','Ihr seid {der Ritter|die Ritterin} mit dem schlechten Licht! Gundel sagt, Ihr habt mich absichtlich nicht gesehen.','You’re the knight with the bad light! Gundel says you didn’t see me on purpose.'],['Kael','Ich habe dich falsch gesehen, Jonte. Und war einmal klug genug, wegzuschauen.','I saw you wrong, Jonte. And for once I was smart enough to look away.'],
  ['Jonte','Ich komme aus Weidenau. Hier, die hab ich gesammelt. Die Leute lassen so was unter den Tischen liegen!','I’m from Weidenau. Here, I’ve been collecting these. You wouldn’t believe what people leave under the tables!']],
 jungeNeu:[['','Auf einer Kiste hinter der Theke steht ein Junge und spült Krüge. Als er Kael sieht, duckt er sich.','A boy stands on a crate behind the bar, washing mugs. When he sees Kael, he ducks.'],['Wirtin Gundel','Schon gut, Jonte. {Der hier|Die hier} trägt keins mehr.','It’s all right, Jonte. This one isn’t wearing one anymore.'],['Jonte','Dann... seht Ihr mich? So richtig? Ich hab Sommersprossen!','Then... you can see me? Properly? I’ve got freckles!']],
 // Lieder
 liedKoenig:[['','Lienhard schlägt die Saiten kräftig an. Die Garde singt laut mit, die Alten nur die Hälfte.','Lienhard strikes up a rousing tune. The guards sing along at the top of their lungs, the old folk only half of it.'],['Spielmann Lienhard','„Und wo er reitet, wird es licht, und wer im Dunkeln steht, den sieht man nicht...“ Die letzte Zeile habe ich nicht geschrieben. Die kam vom Orden.','“And where he rides, the light breaks through, and those in darkness fade from view...” I didn’t write that last line. It came from the Order.']],
 liedTanz:[['','Zwei Takte, und Elsbeth stellt ihr Tablett ab. Drei Takte, und der ganze Boden wackelt.','Two bars in, Elsbeth puts down her tray. Three bars in, the whole floor is shaking.'],['Spielmann Lienhard','„Der Ritter schlief im Sattel ein, sein Pferd ging heim, er kam allein!“ Das ist übrigens unser Helm. Der über der Theke.','“The knight fell asleep, his horse trotted home, and he had to walk back all on his own!” That’s our helmet, by the way. The one above the bar.']],
 liedWiege:[['Spielmann Lienhard','Das? Das spielt man hier nicht. Es ist aus den Grenzlanden. ...Na gut. Aber leise.','That one? We don’t play that here. It’s from the borderlands. ...All right. But softly.'],['','Ein paar einfache Töne. An drei Tischen hört man auf zu kauen. Trude bewegt die Lippen.','A few simple notes. At three tables people stop chewing. Trude is moving her lips.'],
  ['Kael','Ich kenne das. Woher kenne ich das?','I know this. How do I know this?'],['','Das Siegel wird warm. Als Kael wieder hinhört, ist das Lied vorbei.','The seal grows warm. By the time Kael is listening again, the song is over.']],
 liedWiege4:[['','Lienhard spielt das Wiegenlied der Grenzlande. Diesmal spielt er es nicht leise.','Lienhard plays the lullaby of the borderlands. This time he doesn’t play it softly.'],['','Erst summt nur Trude. Dann Egon. Am Ende singt der halbe Raum, und niemand hält die anderen auf.','At first only Trude hums along. Then Egon. By the end half the room is singing, and nobody stops them.']],
 // Hund
 hund:[['','Krümel klopft zweimal mit dem Schwanz auf den Boden, ohne ein Auge zu öffnen.','Crumb thumps his tail on the floor twice without opening an eye.']],
 hundNox:[['','Nox und Krümel sehen sich lange an. Dann rückt Krümel ein Stück zur Seite. Der Platz am Kamin ist jetzt groß genug für zwei.','Nox and Crumb look at each other for a long time. Then Crumb shifts over a little. Now there’s room for two by the fire.']]
};
// Gespräche am Gruppentisch: wer (alle müssen dabei sein), w Bedingung, siegel 1 nur mit Siegel, 0 nur ohne
const TV_TISCH=[
 {id:'bl',wer:['brann','lyra'],siegel:1,z:[['Brann','Drei Bier und eine Milch für {den Kleinen|die Kleine}.','Three beers and a milk for the little one.'],['Kael','Ich trinke Bier, Brann.','I drink beer, Brann.'],['Brann','Einmal hast du Bier getrunken. Danach hast du einem Fass deine Lebensgeschichte erzählt.','You drank beer once. Then you told a barrel your life story.'],['Lyra','Das Fass hat sehr gut zugehört.','The barrel was a very good listener.']]},
 {id:'cas',wer:['cassian'],siegel:1,z:[['Cassian','Ich war noch nie in einer Taverne. Bei den Knappen hieß es, dort verliert man erst sein Gold und dann seine Ehre.','I’ve never been in a tavern before. The squires used to say you lose your gold first, and then your honor.'],['Kael','Und?','And?'],['Cassian','Das Gold hat Wim schon. Auf die Ehre passe ich gerade auf.','Wim already has the gold. I’m keeping an eye on the honor.']]},
 {id:'sb',wer:['serana','brann'],siegel:1,z:[['Serana','Noch eine Runde Karten, Großer?','Another round of cards, big man?'],['Brann','Du hast fünf Asse auf der Hand.','You’re holding five aces.'],['Serana','Und du hast es erst nach vier Runden gemerkt. Das macht vierzig Gold.','And it took you four rounds to notice. That’ll be forty gold.']]},
 {id:'nox',wer:['wolf'],z:[['','Auf dem Nachbartisch lag eben noch eine Wurst. Nox sitzt sehr gerade und sieht sehr unschuldig aus.','There was a sausage on the next table a moment ago. Nox is sitting up very straight and looking very innocent.'],['Schankmagd Elsbeth','Die Wurst schreibe ich an. Auf „Großer schwarzer Hund“.','I’ll put the sausage on the tab. Under “big black dog”.'],['Nox','*leckt sich die Schnauze*','*licks his muzzle*']]},
 {id:'sig',wer:['sigrun'],siegel:1,z:[['','Sigrun setzt den Ellbogen auf den Tisch. Bodo auch. Es dauert ungefähr einen Atemzug.','Sigrun plants her elbow on the table. So does Bodo. It takes about one breath.'],['Gardist Bodo','Ich war noch nicht so weit.','I wasn’t ready.'],['Sigrun','Das sagen sie alle. Der Nächste.','That’s what they all say. Next.']]},
 {id:'ive',wer:['ivette'],siegel:1,z:[['Ivette','Alle starren mich an. Das ist das Gewand, oder?','Everyone’s staring at me. It’s the robe, isn’t it?'],['Kael','Inquisitoren kommen sonst nicht zum Trinken her.','Inquisitors don’t usually come here to drink.'],['Ivette','Ich will ja auch nur die Suppe. Im Orden schmeckt sie nach Gebet. Diese hier schmeckt nach Suppe.','I only want the soup. In the Order it tastes of prayer. This one tastes of soup.']]},
 {id:'mor',wer:['morla'],siegel:1,z:[['Morla','Drei Leute haben schon das Zeichen gegen den bösen Blick gemacht. Ich zähle mit.','Three people have already made the sign against the evil eye. I’m keeping count.'],['Kael','Stört dich das nicht?','Doesn’t that bother you?'],['Morla','Der Vierte bezahlt mir das Essen. Er weiß es nur noch nicht.','The fourth one is buying my dinner. He just doesn’t know it yet.']]},
 {id:'tar',wer:['tarek'],siegel:0,z:[['Tarek','Früher durfte ich nicht mal am Fenster stehen bleiben. Und jetzt sitze ich hier und du bezahlst.','I used not to be allowed to stop at the window. And now here I am, and you’re paying.'],['Kael','Bestell dir, was du willst.','Order whatever you like.'],['Tarek','Alles. Von oben nach unten. Ich war lange hungrig, Kael.','Everything. From top to bottom. I was hungry for a long time, Kael.']]},
 {id:'lob',wer:['lyra'],siegel:0,z:[['Lyra','Weißt du noch, wie wir hier reingekommen sind und alle für dich aufgestanden sind?','Do you remember how everyone used to stand up when you walked in here?'],['Kael','Heute sind sie sitzen geblieben.','Today they stayed in their seats.'],['Lyra','Ja. Ich glaube, das ist besser so. Man redet leichter mit jemandem, der auch sitzt.','Yes. I think it’s better this way. It’s easier to talk to someone who’s sitting down too.']]}
];
// Gerüchte: das erste passende, das Kael noch nicht kennt. Sie zeigen auf Dinge, die es wirklich noch zu finden gibt.
const TV_GERUECHT=[
 {id:'brett',w:()=>kgAktiv()&&!Object.keys(KG).some(k=>S.flags['kg_'+k]),z:['Fassbinder Egon','Am Anschlagbrett vor der Kathedrale hängen Kopfgelder. Echte. Sieben Stück, und keiner hier ist dumm genug dafür.','There are bounties on the notice board outside the cathedral. Real ones. Seven of them, and nobody here is dumb enough to try.']},
 {id:'kloster',w:f=>S.chap>=2&&f.pass&&!f.oda,z:['Alte Trude','Über den Bergpass geht es zum Kloster Morgenstein. Mutter Oda hat schon mehr über Siegel vergessen, als der Orden je zugeben wird.','The mountain pass leads up to Morningstar Monastery. Mother Oda has forgotten more about seals than the Order will ever admit.']},
 {id:'mine',w:f=>f.feld&&!f.minenwyrm,z:['Fassbinder Egon','Ganz im Norden vom Grenzweg liegt eine alte Mine. Da unten frisst etwas die Loren. Samt Rädern. Geht da nur hin, wenn Ihr sehr stark seid.','There’s an old mine at the far north end of the Border Road. Something down there eats the ore carts. Wheels and all. Only go if you’re very strong.']},
 {id:'grab',w:f=>f.hirte&&!f.huegelkoenig,z:['Alte Trude','Nördlich von Weidenau liegen die Hügelgräber. Dort schläft ein König, der nicht gern geweckt wird. Sein Schwert soll größer sein als Bodo.','The barrows lie north of Weidenau. A king sleeps there who doesn’t like being woken. They say his sword is bigger than Bodo.']},
 {id:'panzer',w:f=>S.chap>=2&&f.pass&&!f.pc1,z:['Tuchhändlerin Alheit','Mein Fuhrmann hat am Bergpass eine Kiste verloren, ganz am westlichen Rand. Darin war ein Panzer mit Runen. Wer sie findet, darf sie behalten.','My carter lost a chest on the mountain pass, right at the western edge. There was armor with runes in it. Finders keepers.']},
 {id:'moor',w:f=>S.chap>=2&&f.moor&&!f.mc1,z:['Fassbinder Egon','Im Irrmoor, ganz oben am Nordrand, steht eine Kiste im Schlamm. Ein Torfstecher hat sie gesehen. Holen wollte er sie nicht.','In the bog, right up at the northern edge, there’s a chest sitting in the mud. A peat cutter saw it. He didn’t care to fetch it.']},
 {id:'arena',w:()=>true,z:['Gardist Bodo','Auf der Ostseite der Stadt ist die Arena. Lutz hat dort einmal gekämpft. Einmal.','The arena is on the east side of the city. Lutz fought there once. Once.']},
 {id:'wolf',w:()=>S.chap>=2,z:['Gardist Lutz','Meidet nachts den Nebelwald. Da heult etwas, das kein Wolf ist. Morgens sind die Spuren dann von nackten Füßen.','Stay out of the misty wood at night. Something howls there that isn’t a wolf. And in the morning the tracks are of bare feet.']}
];
const TV_GEREDE=[['Fassbinder Egon','Auf {den Ritter|die Ritterin}! Möge {er|sie} nie so müde werden wie der über der Theke!','To the knight! May you never grow as weary as the one above the bar!'],['Alte Trude','Wer Runden ausgibt, will entweder Freunde oder Vergebung. Mir ist beides recht. Prost.','People who buy rounds want either friends or forgiveness. I’m fine with both. Cheers.'],['Gardist Lutz','Noch so eine Runde, und ich schreibe in den Bericht, dass es zehn Schatten waren!','One more round like that and I’ll put ten shadows in the report!']];
for(const l of[...Object.values(TV),...TV_TISCH.map(t=>t.z),TV_GERUECHT.map(g=>g.z),TV_GEREDE])for(const[,de,en]of l)I18N_D[de]=en;
Object.assign(I18N_D,{'Zum müden Ritter':'The Weary Knight','Wirtin Gundel':'Innkeeper Gundel','Würfel-Wim':'Dicey Wim','Spielmann Lienhard':'Lienhard the Minstrel',
 'Taverne „Zum müden Ritter“. Drinnen lacht jemand.':'The Weary Knight tavern. Somebody is laughing inside.',
 'Was darf’s sein?':'What’ll it be?','Eintopf (15 G)':'Stew (15 G)','Braten (25 G)':'Roast (25 G)','Eine Runde für alle (20 G)':'A round for everyone (20 G)','Zimmer für die Nacht (10 G)':'A room for the night (10 G)',
 'Dafür reicht Euer Gold nicht. Anschreiben tue ich nur bei Trude.':'You haven’t got the gold for that. Trude’s the only one who gets a tab.',
 'Der Eintopf wärmt von innen. Das hält eine Weile vor.':'The stew warms you from the inside. That’ll keep you going for a while.','Der Braten ist so groß wie ein Schild. Danach fühlt sich jeder stark.':'The roast is the size of a shield. Anyone would feel strong after that.',
 'Eintopf: 5 Kämpfe lang weniger Schaden':'Stew: take less damage for 5 battles','Braten: 5 Kämpfe lang mehr Schaden':'Roast: deal more damage for 5 battles','Das Essen wirkt nicht mehr':'The meal has worn off',
 'Ihr habt gerade erst gegessen. Wollt Ihr wirklich noch etwas?':'You’ve only just eaten. Do you really want more?','Ja, her damit':'Yes, bring it on','Lieber nicht':'Better not',
 'Gundel klopft an die Tür. Es gibt Frühstück. (Spielstand gespeichert.)':'Gundel knocks on the door. Breakfast is ready. (Game saved.)',
 'Elsbeth trägt Krüge an jeden Tisch. Die Zungen lösen sich.':'Elsbeth carries mugs to every table. Tongues loosen.',
 'Eine Treppe zu den Gästezimmern. Gundel hat die Schlüssel.':'Stairs to the guest rooms. Gundel has the keys.','Ein Fass Dunkelbier. „Nicht anlehnen“ steht darauf.':'A barrel of dark ale. It says “Do not lean”.',
 'Zinnkrüge und eine Schale Brot. Die Theke ist blank poliert.':'Pewter mugs and a bowl of bread. The bar is polished to a shine.','Der Stammtisch. In die Platte sind Namen geritzt. Manche sind durchgestrichen.':'The regulars’ table. Names are carved into the top. Some are crossed out.',
 'Der Tisch der Garde. Unter einem Krug klebt ein Dienstplan.':'The guards’ table. A duty roster is stuck under one of the mugs.','Ein warmes Feuer. Jemand hat Kastanien in die Glut gelegt.':'A warm fire. Somebody has put chestnuts in the embers.',
 'Ein Lied gefällig? Ich kann drei. Eins davon gut.':'Fancy a song? I know three. One of them well.','Das Lied vom Sonnenkönig':'The Song of the Sun King','Der müde Ritter':'The Weary Knight','Das alte Lied aus den Grenzlanden':'The old song from the borderlands','Heute nicht':'Not today',
 'Was tut Kael?':'What does Kael do?','Wegsehen':'Look away','Den Schatten melden':'Report the shadow',
 'Der freie Tisch in der Mitte. Kael setzt sich und streckt die Beine aus. Niemand will etwas. Das ist schön.':'The empty table in the middle. Kael sits down and stretches out. Nobody wants anything. It’s nice.',
 'Jonte braucht keine Kiste mehr, sagt er. Er steht trotzdem darauf.':'Jonte says he doesn’t need the crate anymore. He’s standing on it anyway.',
 'Der Schatten hinter der Theke spült. Kael sieht in die andere Richtung.':'The shadow behind the bar is washing up. Kael looks the other way.',
 'Einundzwanzig! Würfeln, bis man aufhört. Wer näher an die 21 kommt, gewinnt. Wer drüber ist, verliert. Einsatz?':'Twenty-one! Roll until you stop. Whoever gets closer to 21 wins. Go over and you lose. Your stake?',
 'Ohne Gold kein Spiel. Ich habe auch meine Grundsätze.':'No gold, no game. Even I have principles.','Mein Beutel ist leer! Ihr habt mich ausgezogen. Kommt wieder, wenn wieder Dumme in der Stadt sind.':'My purse is empty! You’ve cleaned me out. Come back when there are fools in town again.',
 'Weiterwürfeln':'Roll again','Aufhören':'Stop','Nichts':'Nothing','Noch eine Partie?':'Another game?','Nochmal':'Again','Genug':'Enough','10 Gold':'10 gold','25 Gold':'25 gold','50 Gold':'50 gold','Doch nicht':'Never mind',
 'Verloren':'Lost','Gewonnen':'Won','Gleichstand, Einsatz zurück':'A tie, stake returned'});
async function tvSpiel(z){for(const[w,de]of z)w?await say(w,de):await Nar(de)}

/* ---------- Wirtin: Essen, Runde, Zimmer ---------- */
const TV_ESSEN={eintopf:{p:15,t:'Der Eintopf wärmt von innen. Das hält eine Weile vor.',m:'Eintopf: 5 Kämpfe lang weniger Schaden'},braten:{p:25,t:'Der Braten ist so groß wie ein Schild. Danach fühlt sich jeder stark.',m:'Braten: 5 Kämpfe lang mehr Schaden'}};
const TV_KAEMPFE=5,TV_SCHUTZ=.92,TV_KRAFT=1.08;
async function tvWirtin(){
  const G='Wirtin Gundel',f=S.flags;
  const r=await ask('Was darf’s sein?',['Eintopf (15 G)','Braten (25 G)','Eine Runde für alle (20 G)','Zimmer für die Nacht (10 G)','Nichts'],G);
  if(r<0||r>3)return;
  const p=[15,25,20,10][r];if(S.gold<p)return say(G,'Dafür reicht Euer Gold nicht. Anschreiben tue ich nur bei Trude.');
  if(r<2){if(S.essen&&S.essen.n>0&&await ask('Ihr habt gerade erst gegessen. Wollt Ihr wirklich noch etwas?',['Ja, her damit','Lieber nicht'],G)!==0)return;
    const k=r?'braten':'eintopf';S.gold-=p;S.essen={k,n:TV_KAEMPFE};sfx('heal');await say(G,TV_ESSEN[k].t);toast(TV_ESSEN[k].m);return save()}
  S.gold-=p;
  if(r===2){sfx('ok');await Nar('Elsbeth trägt Krüge an jeden Tisch. Die Zungen lösen sich.');
    const g=TV_GERUECHT.find(g=>!f['tvg_'+g.id]&&g.w(f));if(g){f['tvg_'+g.id]=1;await say(g.z[0],g.z[1])}else{const g=pick(TV_GEREDE);await say(g[0],g[1])}return save()}
  await fadeTo(1,400);healAll();save();await sleep(400);await fadeTo(0,400);await say(G,'Gundel klopft an die Tür. Es gibt Frühstück. (Spielstand gespeichert.)');
}
// Das Essen wirkt nur auf die Gruppe: Eintopf schützt etwas, Braten macht etwas stärker
{const alt=bufM;bufM=function(u,t,mag){let k=alt(u,t,mag);const e=S&&S.essen;if(e&&e.n>0&&B&&!S.tt){if(e.k==='braten'&&B.pa.includes(u)&&!B.pa.includes(t))k*=TV_KRAFT;if(e.k==='eintopf'&&B.pa.includes(t)&&!B.pa.includes(u))k*=TV_SCHUTZ}return k}}
{const alt=battle;battle=async function(ids,o){try{return await alt(ids,o)}finally{if(S&&S.essen&&S.essen.n>0&&!S.tt&&--S.essen.n<=0){delete S.essen;setTimeout(()=>{if(mode==='walk')toast('Das Essen wirkt nicht mehr')},900)}}}}

/* ---------- Küchenjunge Jonte ---------- */
const tvJonteDa=()=>S.chap>=2&&!!S.flags.hirte&&S.flags.tvJunge!==2;
async function tvJonte(){
  const f=S.flags;
  if(!tvJonteDa()){if(f.tvJunge===2)return tvSpiel(S.seal?TV.jungeLeer:TV.jungeLeer4);return Nar('Zinnkrüge und eine Schale Brot. Die Theke ist blank poliert.')}
  if(!S.seal){
    if(f.tvJunge===3)return Nar('Jonte braucht keine Kiste mehr, sagt er. Er steht trotzdem darauf.');
    const alt=f.tvJunge;f.tvJunge=3;await tvSpiel(alt?TV.jungeDank:TV.jungeNeu);if(alt){S.items.aether=(S.items.aether||0)+3;sfx('ok');toast('3× '+IT.aether.n)}return save()}
  if(f.tvJunge)return Nar('Der Schatten hinter der Theke spült. Kael sieht in die andere Richtung.');
  await tvSpiel(TV.junge);
  const r=await ask('Was tut Kael?',['Wegsehen','Den Schatten melden']);
  if(r===1){await tvSpiel(TV.jungeMeld);f.tvJunge=2}else{await tvSpiel(TV.jungeWeg);f.tvJunge=1}
  save();
}

/* ---------- Spielmann ---------- */
async function tvLied(){
  const r=await ask('Ein Lied gefällig? Ich kann drei. Eins davon gut.',['Das Lied vom Sonnenkönig','Der müde Ritter','Das alte Lied aus den Grenzlanden','Heute nicht'],'Spielmann Lienhard');
  if(r>=0&&r<3)await tvLiedSpielen(r);
}
async function tvLiedSpielen(r){
  const alt=BGM;BGM=['koenig','taverne','wiegenlied'][r];
  try{await tvSpiel(r===0?TV.liedKoenig:r===1?TV.liedTanz:S.seal?TV.liedWiege:TV.liedWiege4)}finally{BGM=alt}
}

/* ---------- Gruppentisch ---------- */
async function tvTisch(){
  const f=S.flags,t=TV_TISCH.find(t=>!f['tvt_'+t.id]&&t.wer.every(has)&&(t.siegel==null||!!t.siegel===!!S.seal));
  if(!t)return Nar('Der freie Tisch in der Mitte. Kael setzt sich und streckt die Beine aus. Niemand will etwas. Das ist schön.');
  f['tvt_'+t.id]=1;await tvSpiel(t.z);save();
}

/* ---------- Würfelspiel „Einundzwanzig“ ---------- */
const TV_WIM_BEUTEL=200; // mehr verliert Wim in einem Kapitel nicht. Er würfelt bis 18, das ist fast genau ausgeglichen
const TV_AUGEN=[[],[[3,3]],[[1,1],[5,5]],[[1,1],[3,3],[5,5]],[[1,1],[5,1],[1,5],[5,5]],[[1,1],[5,1],[3,3],[1,5],[5,5]],[[1,1],[5,1],[1,3],[5,3],[1,5],[5,5]]];
function tvBrett(){
  const d=el('tvw','<canvas width="168" height="58"></canvas>'),x=d.firstChild.getContext('2d'),R=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
  const reihe=(y,name,w,roll)=>{const s=w.reduce((a,b)=>a+b,0);x.font='800 10px Nunito,system-ui,sans-serif';x.textAlign='left';x.fillStyle=s>21?'#ff8a7a':'#fff4d8';x.fillText(name,4,y+12);x.textAlign='right';x.font='800 13px Nunito,system-ui,sans-serif';x.fillText(s||'',163,y+13);
    const n=w.length+(roll?1:0),ab=Math.min(16,n>1?88/(n-1):16);for(let i=0;i<n;i++){const v=i<w.length?w[i]:1+Math.random()*6|0,a=Math.round(36+i*ab),b=y+1+(i>=w.length?(Math.random()*3|0)-1:0);R(a,b,13,14,'#1a1020');R(a+1,b+1,11,11,'#f8f4e8');R(a+1,b+12,11,1,'#b8b0a0');for(const[p,q]of TV_AUGEN[v])R(a+2+p*1.25|0,b+2+q*1.25|0,2,2,v===1?'#c8342c':'#1a1020')}};
  return{d,mal(a,b,ra,rb){x.clearRect(0,0,168,58);R(0,28,168,1,'rgba(255,255,255,.25)');reihe(6,gT('Kael'),a,ra);reihe(35,'Wim',b,rb)}};
}
async function tvWim(){
  const W_='Würfel-Wim',f=S.flags,summe=a=>a.reduce((x,y)=>x+y,0);if(f.tvWimK!==S.chap){f.tvWimK=S.chap;f.tvWim=0}
  while(true){
    if((f.tvWim||0)>=TV_WIM_BEUTEL)return say(W_,'Mein Beutel ist leer! Ihr habt mich ausgezogen. Kommt wieder, wenn wieder Dumme in der Stadt sind.');
    if(S.gold<10)return say(W_,'Ohne Gold kein Spiel. Ich habe auch meine Grundsätze.');
    const E=[10,25,50].filter(e=>S.gold>=e),r=await ask('Einundzwanzig! Würfeln, bis man aufhört. Wer näher an die 21 kommt, gewinnt. Wer drüber ist, verliert. Einsatz?',[...E.map(e=>e+' Gold'),'Doch nicht'],W_);
    if(r<0||r>=E.length)return;const e=E[r],T_=tvBrett(),ich=[],er=[];
    // Der Einsatz ist sofort weg, damit Neuladen mitten im Spiel nichts bringt
    S.gold-=e;f.tvWim=(f.tvWim||0)-e;save();
    const wurf=async(l,ra)=>{for(let i=0;i<6;i++){T_.mal(ich,er,ra,!ra);sfx('blip');await sleep(60)}l.push(1+Math.random()*6|0);T_.mal(ich,er);await sleep(260)};
    try{
      await wurf(ich,true);await wurf(ich,true);await wurf(ich,true);await wurf(er,false);
      while(summe(ich)<21&&await ask(isEN()?`You have ${summe(ich)}.`:`Du hast ${summe(ich)}.`,['Weiterwürfeln','Aufhören'],W_)===0)await wurf(ich,true);
      const a=summe(ich);if(a<=21)while(summe(er)<18)await wurf(er,false);const b=summe(er),g=a>21?-1:b>21||a>b?1:a===b?0:-1;
      const zu=g>0?2*e:g===0?e:0;S.gold+=zu;f.tvWim+=zu;sfx(g>0?'ok':g<0?'no':'blip');toast(g>0?'Gewonnen':g<0?'Verloren':'Gleichstand, Einsatz zurück');save();
      if(await ask('Noch eine Partie?',['Nochmal','Genug'],W_)!==0)return;
    }finally{T_.d.remove()}
  }
}

/* ---------- Figuren und Dinge ---------- */
{const alt=ents;ents=function(){const a=alt();if(!S||S.tt||S.rb)return a;
  if(S.map==='stadt')a.push({id:'tvschild',x:21,y:14,prop:'tvschild',talk:()=>Nar('Taverne „Zum müden Ritter“. Drinnen lacht jemand.')});
  if(S.map!=='taverne')return a;
  const nar=t=>()=>Nar(t),breit=(id,x,y,b,o)=>{a.push({id,x,y,b,...o});for(let i=1;i<b;i++)a.push({id:id+'_'+i,x:x+i,y,spot:1,talk:o.talk})};
  const theke=nar('Zinnkrüge und eine Schale Brot. Die Theke ist blank poliert.');
  breit('tvkamin',3,1,2,{prop:'kamin',talk:nar('Ein warmes Feuer. Jemand hat Kastanien in die Glut gelegt.')});
  a.push({id:'tvhund',x:5,y:2,prop:'tvhund',talk:()=>tvSpiel(has('wolf')?TV.hundNox:TV.hund)});
  a.push({id:'tvpodest',x:7,y:1,prop:'tvpodest',flach:1,spot:0},{id:'tvlied',x:8,y:1,look:'lienhard',talk:tvLied});
  breit('tvregal',13,1,5,{prop:'tvregal'});
  for(const y of[2,3])a.push({id:'tvfass'+y,x:12,y,prop:'tvfass',talk:nar('Ein Fass Dunkelbier. „Nicht anlehnen“ steht darauf.')});
  a.push({id:'tvtheke',x:12,y:4,b:7,prop:'tvtheke',talk:theke});
  for(let x=13;x<19;x++)a.push({id:'tvtheke_'+x,x,y:4,prop:'tvleer',talk:x>=14&&x<=16?tvWirtin:x>=17?tvJonte:theke});
  a.push({id:'tvwirtin',x:15,y:3,look:'gundel',talk:tvWirtin});
  if(tvJonteDa())a.push({id:'tvjonte',x:17,y:3,look:'jonte',shadow:!!S.seal,talk:tvJonte});
  breit('tvstamm',3,5,2,{prop:'tvtisch',v:0,talk:nar('Der Stammtisch. In die Platte sind Namen geritzt. Manche sind durchgestrichen.')});
  breit('tvgarde',3,9,2,{prop:'tvtisch',v:2,talk:nar('Der Tisch der Garde. Unter einem Krug klebt ein Dienstplan.')});
  breit('tvgruppe',10,6,2,{prop:'tvtisch',v:2,talk:tvTisch});
  breit('tvwuerfel',14,9,2,{prop:'tvtisch',v:1,talk:tvWim});
  a.push({id:'tvwim',x:16,y:9,look:'wim',talk:tvWim});
  a.push({id:'tvtreppe',x:16,y:12,prop:'treppeauf',talk:nar('Eine Treppe zu den Gästezimmern. Gundel hat die Schlüssel.')});
  return a}}
{const alt=go;go=async function(map,x,y){const r=await alt(map,x,y);
  if(S&&S.map==='taverne'&&!S.flags.taverne&&!S.tt){S.flags.taverne=1;await tvSpiel(S.flags.route?TV.reinRoute:TV.rein);save()}return r}}
