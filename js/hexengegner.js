// Sunseal · Das Pfandhaus: Aussehen der Hexen und ihrer Kundschaft, die Namenlose, der Gläubiger und die Beute (Ort in pfandhaus.js, Geschichte in hexenstory.js)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach gebietsgegner.js, vor monsterbuch.js und elemente.js).

/* ---------- Leute ---------- */
Object.assign(LK,{
  hzortrud:{hair:'#c8ccc0',hs:'long',hmid:1,fem:1,skin:'#e2c4a8',a:{t:'robe',c:'#2c4038',trim:'#8aa878',sash:'#5a6a3a'},cape:'#1c2a26',w:{t:'stab',c:'#4a3a2a',o:'#8aff9a'}},
  hzgriet:{hair:'#a04a2c',hs:'long',hmid:1,fem:1,skin:'#f0c8a4',a:{t:'robe',c:'#6a2c4a',trim:'#e0b868',sash:'#3a1a2c'}},
  hzwencke:{hair:'#e8d49a',hs:'long',fem:1,skin:'#fae0cc',a:{t:'robe',c:'#4a6a8a',trim:'#d8e4ec'}},
  // Wencke, wenn das Schuldbuch verbrannt ist
  hzwenckealt:{hair:'#e8e8e4',hs:'long',hmid:1,fem:1,skin:'#ecccb4',a:{t:'robe',c:'#4a6a8a',trim:'#d8e4ec'}},
  hztilla:{child:1,hair:'#8a5a34',hs:'long',fem:1,skin:'#f2cca8',a:{c:'#c88a3a'},legs:'#5a4a4a'},
  hzjorrit:{hair:'#8a5a34',hs:'short',beard:'#8a5a34',skin:'#e0b088',a:{t:'tunic',c:'#5a6a4a'},belt:'#3a2a1c',legs:'#4a4238'},
  hzrosa:{hair:'#b85a34',hs:'long',fem:1,skin:'#eac8ac',a:{t:'robe',c:'#8a3a52',trim:'#f0c8d0'}},
  hznamenlos:{mon:'hznamenlos',dog:1,body:'#5a6470',dark:'#1c2230'},
  hzglaeubiger:{mon:'hzglaeubiger',dog:1,body:'#3c3448',dark:'#0a1014'}
});
Object.assign(NF,{
  hzortrud:{f:'offen',auge:'schmal',iris:'#7aa86a',alt:2,kette:'#8aa878'},
  hzgriet:{f:'dutt',auge:'klar',iris:'#c88a3a',schuerze:'#3a2430',freck:1,spott:1},
  hzwencke:{f:'offen',auge:'weich',iris:'#7ab0d0'},
  hzwenckealt:{f:'dutt',auge:'weich',iris:'#7ab0d0',alt:2,schal:'#a8c0d8'},
  hztilla:{f:'zoepfe',auge:'rund',iris:'#7a5a34',freck:1},
  hzjorrit:{f:'wirr',bart:'kurz',auge:'weich',iris:'#7a5a34',breit:1},
  hzrosa:{f:'locken',auge:'klar',iris:'#c88a3a',freck:1}
});
for(const id of['hzortrud','hzgriet','hzwencke','hzwenckealt','hztilla','hzjorrit','hzrosa'])nfAnmelden(id);
Object.assign(PORT,{'Ortrud':'hzortrud','Griet':'hzgriet','Wencke':'hzwencke','Alte Wencke':'hzwenckealt','Tilla':'hztilla','Jorrit':'hzjorrit','Rosa':'hzrosa'});

/* ---------- Die Namenlose: eine Moorhexe, aus der die Farbe herausgelaufen ist ---------- */
const HZ_BLASS=hzBlass('#1a2030','#6a7888','#dce8f0');
function hzBlass(a,b,d){return c=>{if(typeof c!=='string'||c[0]!=='#'||c.length!==7)return c;const h=(parseInt(c.slice(1,3),16)*.3+parseInt(c.slice(3,5),16)*.59+parseInt(c.slice(5,7),16)*.11)/255;return gbMix(c,h<.5?gbMix(a,b,Math.round(h*40)/20):gbMix(b,d,Math.round((h-.5)*40)/20),.8)}}
GB_BILD.hznamenlos=function(o,L,pose,fr,sw){
  const n=L.length,r=GB_BILD.moorhexe(o,L,pose,fr,sw);for(let i=n;i<L.length;i++){const e=L[i],k=e.length-1;e[k]=HZ_BLASS(e[k])}
  return r};

/* ---------- Der Gläubiger ---------- */
/* Er besteht aus allem, was nie abgeholt wurde: Mäntel, Masken, Uhren, Gläser. Als Kopf trägt er das größte Glas im Haus.
   In den Falten stecken Gesichter, die nicht seine sind. Aus ihnen spricht er. */
GB_BILD.hzglaeubiger=function(o,L,pose,fr,sw){
  const M=gbMal(1,176,150,86,84),{st,ca,hu,zu,q}=gbLage(o,pose,sw),w=o.zg,X=st?7:hu?-5:0,Y=hu?3:ca?-3:q,wh=sw?2:0,
    ma=gbRamp('#3a3a5c','#0a0c18','#a8a8d8'),mb=gbRamp('#5a2c44','#14080f','#d898b0'),mc=gbRamp('#3c5040','#0a1410','#a8c8a0'),md=gbRamp('#6a5030','#1a1008','#e0c080'),ho=gbRamp('#7a5a3a','#1c100a','#e0b888'),go=gbRamp('#c8963c','#2a1410','#fff0b0'),
    ha=gbRamp('#8aa098','#1a2a2c','#e8fff4'),bl=gbRamp('#d8d8c8','#4a5058','#ffffff'),gl=gbRamp('#4a7a78','#0c2024','#d8fff0'),pa=gbRamp('#ecdcb4','#6a5038','#ffffff'),
    stoff=(x,y)=>(x+(y>>2))%5===0?-.16:(x*2+y)%11===0?.1:0;
  // schwarzes Wasser, in dem er steht
  for(const[a,b,c]of[[0,26,3],[40,38,3.4],[80,22,2.6]])M.k(a,60,b,c,'#0a1c1e',null,0);M.k(38,60,34,2.2,'#1c4440',null,0);
  // Arm hinten: lange Ärmel, jeder von jemand anderem
  const hand=(x,y,a,s=1)=>{M.k(x,y,3.6*s,3.2*s,ha);for(let i=-1;i<3;i++){const u=a+(i-.5)*.42,l=(i===2?7:11)*s;M.kette([[x+Math.cos(u)*2,y+Math.sin(u)*2,1.5*s],[x+Math.cos(u)*l*.6,y+Math.sin(u)*l*.6-1,1.2*s],[x+Math.cos(u+.18)*l,y+Math.sin(u+.18)*l,.5]],ha)}},
    zettel=(x,y,n)=>{for(let i=0;i<n;i++){const a=x+Math.sin(i*.8+(sw?.5:0))*2.6,b=y+4+i*5.4;M.ln(a,b-4,a,b,'#8a7a5a');M.v([[a-2.2,b],[a+2.4,b+.4],[a+2,b+4],[a-2.4,b+3.6]],pa,null,0);M.p(a-1,b+1.4,'#5a4838',2,1)}};
  M.ruck(X*.6,Y);
  if(ca){M.kette([[16,-2,8],[-2,-20,6.6]],mc,stoff);M.kette([[-2,-20,6],[-6,-42,4.4]],md,stoff);hand(-6,-47,-1.7);zettel(-3,-42,4)}
  else{M.kette([[16,-2,8],[-4,12,6.6]],mc,stoff);M.kette([[-4,12,6],[-13,31,4.4]],md,stoff);hand(-14,36,1.9);zettel(-13,38,3)}
  // Leib: übereinandergehängte Mäntel, die im Wasser schleifen
  M.ruck(X*.5,Y*.6);M.v([[8,-10],[62,-12],[78,20],[84+wh*.5,58],[70,55],[62,61],[50,56],[38,62],[26,56],[14,61],[4,55],[-10-wh*.5,58],[-2,22]],ma,stoff);
  M.v([[10,-8],[32,-10],[30,18],[22,44],[16,58],[8,52],[-3,55],[2,18]],mb,stoff);M.v([[46,-12],[64,-10],[78,22],[80,52],[70,49],[62,55],[54,36],[46,14]],mc,stoff);
  M.ruck(X*.8,Y);M.v([[20,-8],[52,-8],[56,14],[50,36],[40,50],[28,38],[20,16]],md,stoff);M.v([[14,-14],[60,-15],[66,-4],[52,4],[38,0],[22,5],[8,-3]],mb,stoff);
  for(const[a,b]of[[33,8],[34,16],[35,24]]){M.k(a,b,1.8,1.8,go);M.p(a,b,'#fff8d0')}
  // Gesichter, die im Stoff stecken; bei der Verwandlung schreien sie
  const maske=(x,y,s,k)=>{M.k(x,y,6*s,7.4*s,bl,GB_HAUT);const c='#101820';if(k===1){M.ln(x-3.4*s,y-1.6*s,x-1*s,y-1*s,c,1.3);M.ln(x+1.2*s,y-1*s,x+3.6*s,y-1.6*s,c,1.3)}else{M.k(x-2.4*s,y-1.4*s,1.3*s,1.5*s,c,null,0);M.k(x+2.4*s,y-1.4*s,1.3*s,1.5*s,c,null,0);if(w||ca){M.p(x-2.4*s,y-1.4*s,w?'#ff9ad0':'#8affb0');M.p(x+2.4*s,y-1.4*s,w?'#ff9ad0':'#8affb0')}}
    const m=w||ca?2.6:st?2:k===2?1.8:.8;M.k(x,y+3.2*s,(k===1?1.2:2)*s,m*s,c,null,0);M.p(x-4*s,y-4*s,'#ffffff')};
  maske(14,14,1,1);maske(62,12,1.06,2);maske(40,40,.94,0);maske(20,36,.72,2);maske(68,36,.74,1);
  // was sonst noch an ihm hängt: Uhr, Schlüssel, Spiegel, Kinderschuh
  M.kette([[24,-4,1],[30,3,1],[44,3,1],[52,-5,1]],go);M.k(44,8,4.4,4.4,go);M.k(44,8,3,3,'#f4ecd0',null,0);M.ln(44,8,44,6,'#1c1420');M.ln(44,8,46,9,'#1c1420');
  M.k(27,8,2.4,2.4,go);M.k(27,8,1.1,1.1,'#1a1008',null,0);M.g(27,10,27,17,.9,.9,go);M.ln(27,16,30,16,go[4]);M.ln(27,14,29,14,go[4]);
  M.k(54,26,4,5,go);M.k(54,26,2.7,3.7,'#9ac8d0',null,0);M.ln(52.6,27.6,55,23.6,'#ffffff');
  M.v([[24,24],[28,24],[28,29],[33,30],[33,33],[24,33]],ho);M.ln(24,24,20,18,'#8a7a5a');
  // Gläser an Ketten
  const glas=(x,y,s,c,oben)=>{if(oben)M.ln(...oben,x,y-6*s,'#9a9aa8');M.v([[x-3.4*s,y-4*s],[x+3.4*s,y-4*s],[x+4*s,y+5*s],[x-4*s,y+5*s]],gl);M.v([[x-3*s,y-1*s],[x+3*s,y-1*s],[x+3.4*s,y+4.4*s],[x-3.4*s,y+4.4*s]],c,null,0);M.k(x,y+2*s,1.3*s,1.3*s,'#ffffff',null,0);M.g(x-2.6*s,y-5*s,x+2.6*s,y-5*s,1.2*s,1.2*s,ho);M.ln(x-2.4*s,y-2.4*s,x-2.6*s,y+3*s,'#e8fff8')};
  glas(6,30+wh*.4,1,'#d85a70',[8,4]);glas(76,26-wh*.4,1.1,'#5ac88a',[66,-4]);glas(48,52,.8,'#d8a040',[50,40]);
  // Kragen und Kopf: das größte Glas im Haus
  M.ruck(X+(st?5:hu?-3:0),Y+(st?3:0));M.v([[20,-12],[54,-12],[58,-19],[48,-23],[27,-23],[17,-18]],go);
  const kx=38,F=w?'#5a1c4a':'#16403c',H_=w?'#c83a90':'#2c8468';
  M.v([[22,-22],[54,-22],[58,-34],[57,-56],[50,-64],[27,-64],[20,-56],[19,-34]],gl);M.v([[24,-24],[52,-24],[55,-34],[54.4,-52],[22.6,-52],[22,-34]],F,null,0);M.k(kx-3,-36,11,9,H_,null,0);M.k(kx+4,-44,8,6,H_,null,0);
  // darin treiben zwei Augen und ein Mund, die nicht zusammengehören
  if(zu){M.ln(29,-42,35,-41,'#c8ffe0',1.4);M.ln(43,-39,49,-40,'#c8ffe0',1.4)}else{for(const[a,b,r]of[[32,-43-wh*.4,3.4],[46,-38+wh*.4,2.7]]){M.k(a,b,r+1.4,r+1.3,gbMix(w?'#ffb0e0':'#a0ffd0',F,.5),null,0);M.k(a,b,r,r,w?'#ffd0ec':'#e0fff0',null,0);M.k(a+1,b+.3,r*.42,r*.5,'#0a1418',null,0)}}
  {const m=st||ca||w?3.6:hu?2.6:1.2;M.k(kx+2,-30,6.4,m+1,'#e8b0a8',null,0);M.k(kx+2,-30,5,m,'#200810',null,0);if(m>2)for(let i=0;i<4;i++)M.p(kx-2+i*2.6,-30-m+1,'#fff8e8',2,2)}
  for(const[a,b]of[[27,-50],[50,-48],[44,-27],[25,-32]])M.k(a,b+(sw?1:0),1.1,1.1,'#c8ffe8',null,0);
  M.g(24,-32,24,-54,1.2,.9,'#e8fff8',null,0);M.g(27.4,-57,31,-60,.9,.7,'#ffffff',null,0);M.ln(54.6,-30,55,-50,'#0c2024');
  // Deckel mit Wachs und einer Kerze
  M.v([[23,-62],[54,-62],[56,-68],[21,-68]],ho,GB_RINDE);M.k(kx,-69,15,3,ho);for(const[a,b,c]of[[24,-66,7],[33,-66,4],[48,-66,9],[53,-66,5]])M.g(a,b,a,b+c,1.7,1,'#d8e8c0',null,0);M.g(kx,-70,kx,-77,2.6,2.2,gbRamp('#d8e8c0','#5a6a50','#ffffff'));M.k(kx+(sw?.6:-.4),-81,1.9,3.2,w?'#ff8ad0':'#8aff9a',null,0);M.p(kx,-81,'#ffffff',1,2);
  if(w){hzSprung(M,[[52,-60],[47,-52],[51,-46],[45,-39]]);hzSprung(M,[[22,-40],[27,-37],[25,-30]])}
  // Arm vorn
  M.ruck(X,Y);
  if(st){M.kette([[58,-4,9],[74,4,7]],ma,stoff);M.kette([[74,4,6.4],[93,12,4.6]],mb,stoff);hand(98,14,.12,1.16);zettel(90,16,3)}
  else if(ca){M.kette([[58,-4,9],[74,-20,7]],ma,stoff);M.kette([[74,-20,6.4],[82,-42,4.6]],mb,stoff);hand(83,-47,-1.35,1.1);zettel(78,-40,4)}
  else{M.kette([[58,-4,9],[74,10,7]],ma,stoff);M.kette([[74,10,6.4],[85,28,4.6]],mb,stoff);hand(87,33,1.2,1.1);zettel(84,34,3)}
  M.ruck();for(const[a,b]of[[-8,57],[20,60],[58,60],[88,57]])M.p(a,b+q,'#8ac8b0',4,1);
  return M.aus(L)};
function hzSprung(M,l){for(let i=0;i<l.length-1;i++){M.ln(...l[i],...l[i+1],'#0c1418',2);M.ln(...l[i],...l[i+1],'#ffe8f8',1)}}

/* ---------- Werte ---------- */
Object.assign(EN,{
  hznamenlos:{real:1,lvS:1,n:'Die Namenlose',tn:'Die Namenlose',look:'hznamenlos',hp:1700,atk:27,def:11,mag:30,spd:13,xp:180,g:0,
    lines:['Wer bin ich? Sag es. Sag es!','Ich hatte ein Bett. Ich hatte einen Hund. Wie hieß der Hund?','Nicht Hexe rufen. Da dreht sich jede um.']},
  hzglaeubiger:{boss:1,real:1,lvS:1,n:'Der Gläubiger',tn:'Der Gläubiger',look:'hzglaeubiger',hp:2700,atk:41,def:15,mag:42,spd:12,xp:460,g:500,
    lines:['*mit der Stimme eines alten Mannes* Nur bis zum Winter, sagten Sie.','*mit der Stimme eines Kindes* Bekomme ich das wieder?','*mit vielen Stimmen* Der Betrag ist gestiegen.']}
});
Object.assign(LORE,{
  hznamenlos:['Eine Moorhexe. Sie hat ihren Namen dem Bösen verkauft.','Sie hat ihren Namen ins Pfandhaus getragen, damit niemand sie mehr rufen kann. Dann hat es niemand mehr getan.'],
  hzglaeubiger:['Ein Dämon aus dem Keller der Hexen. Er nimmt, was ihm nicht gehört.','Er ist aus allem gewachsen, was nie abgeholt wurde. Er will nur, was ihm versprochen ist: dass endlich jemand kommt.']
});
Object.assign(FAEH,{
  hznamenlos:[{n:['Wie heiße ich?','What’s My Name?'],a:'stat',alle:1,b:['schwach',2],fx:'nebel',c:['#a8c0d0','#2a3444']},
    {n:['Leeres Wort','Empty Word'],a:'wurf',mag:1,m:1.3,el:'dunkel',c:['#dce8f0','#5a6a80']},
    {n:['Kaltes Moorwasser','Cold Bog Water'],a:'alle',mag:1,m:.75,el:'eis',fx:'flut',c:['#8aa8b8','#dce8f0']},
    {n:['Klammern','Clinging'],a:'hieb',m:1.2,b:['mark',2],fx:'klaue',c:['#a8c0d0']}],
  hzglaeubiger:[{gross:1,n:['Alles ist fällig','Everything Is Due'],a:'alle',mag:1,m:1.6,el:'dunkel',fx:'finster',c:['#8affb0','#1c3a38'],v:['schlägt das Buch zu. Alle Gläser im Keller fangen an zu reden.','slams the ledger shut. Every jar in the cellar starts to talk.']},
    {gross:1,n:['Der letzte Posten','The Final Item'],a:'hieb',m:2.4,sauge:.4,ph:2,fx:'klaue',c:['#ff9ad0','#3a0c2c'],v:['zeigt auf jemanden und fährt mit dem Finger bis ganz unten.','points at someone and runs a finger all the way down the page.']},
    {n:['Mahnung','Reminder'],a:'stat',alle:1,b:['schwach',2],fx:'nebel',c:['#8affb0','#142c2c']},
    {n:['Griff in die Tasche','Hand in the Pocket'],a:'hieb',m:1.35,sauge:.3,fx:'klaue',c:['#8aa098','#e8fff4']},
    {n:['Fremde Stimmen','Borrowed Voices'],a:'alle',mag:1,m:.8,weg:1,fx:'welle',c:['#d8b0ff','#8affb0']},
    {n:['Mantel über Mantel','Coat upon Coat'],a:'selbst',b:['def',2],g:.6,c:['#6a5030']},
    {n:['Zinsen','Interest'],a:'stat',alle:1,b:['mark',2],ph:2,g:2,fx:'finster',c:['#ff9ad0','#2a0c24']}]
});
for(const id of['hznamenlos','hzglaeubiger'])for(const f of FAEH[id]){I18N_D[f.n[0]]??=f.n[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}
PHASE.hzglaeubiger=['Das große Glas bekommt einen Sprung. Jetzt reden alle Stimmen gleichzeitig.'];
BOSSRUF.hzglaeubiger=['*mit Kaels Stimme* Ich hole es gleich wieder ab. Versprochen.','*ganz leise* Dann... kommt keiner mehr?'];
BA_FARBE.hzglaeubiger=['#8affb0','#142c2c'];

/* ---------- Beute und Geschenke ---------- */
Object.assign(EQ,{
  hzente:{n:'Tillas Holzente',s:'r',who:FQ_ALLE,def:4,get mag(){return jeKap(4,6,8)}},
  hzmarke:{n:'Pfandmarke Nummer 47',s:'r',who:FQ_ALLE,get atk(){return jeKap(4,6,8)},spd:1},
  hznadel:{n:'Rosas Haarnadel',s:'r',who:FQ_ALLE,spd:4,get mag(){return jeKap(4,6,8)}},
  hzschild:{n:'Leeres Namensschild',s:'r',who:FQ_ALLE,get atk(){return jeKap(5,7,9)},def:-2},
  hzstimme:{n:'Lied der Hebamme',s:'r',who:['morla'],mag:11,def:4,fx:'mp'},
  hzasche:{n:'Asche des Schuldbuchs',s:'r',who:FQ_ALLE,atk:6,mag:8,fx:'regen'},
  hzwaage:{n:'Griets Waage',s:'r',who:FQ_ALLE,def:9,mag:6,fx:'gold'},
  hzbuch:{n:'Das Schuldbuch',s:'r',who:['kael'],atk:11,mag:11,def:-3}
});
for(const k of['hzente','hzmarke','hznadel','hzschild','hzstimme','hzasche','hzwaage','hzbuch'])RZ_NO.add(k);

wrEN({
 'Alte Wencke':'Old Wencke','Die Namenlose':'The Nameless One','Der Gläubiger':'The Creditor',
 'Wer bin ich? Sag es. Sag es!':'Who am I? Say it. Say it!','Ich hatte ein Bett. Ich hatte einen Hund. Wie hieß der Hund?':'I had a bed. I had a dog. What was the dog’s name?','Nicht Hexe rufen. Da dreht sich jede um.':'Don’t call out “witch.” We all turn around.',
 '*mit der Stimme eines alten Mannes* Nur bis zum Winter, sagten Sie.':'*in an old man’s voice* Only until winter, you said.','*mit der Stimme eines Kindes* Bekomme ich das wieder?':'*in a child’s voice* Do I get it back?','*mit vielen Stimmen* Der Betrag ist gestiegen.':'*in many voices* The amount has gone up.',
 'Eine Moorhexe. Sie hat ihren Namen dem Bösen verkauft.':'A bog witch. She sold her name to evil.','Sie hat ihren Namen ins Pfandhaus getragen, damit niemand sie mehr rufen kann. Dann hat es niemand mehr getan.':'She took her name to the pawnshop so that no one could call her anymore. And then no one did.',
 'Ein Dämon aus dem Keller der Hexen. Er nimmt, was ihm nicht gehört.':'A demon from the witches’ cellar. It takes what isn’t its own.','Er ist aus allem gewachsen, was nie abgeholt wurde. Er will nur, was ihm versprochen ist: dass endlich jemand kommt.':'It grew out of everything that was never collected. It only wants what it was promised: for somebody to come at last.',
 'Das große Glas bekommt einen Sprung. Jetzt reden alle Stimmen gleichzeitig.':'The great jar cracks. Now all the voices are talking at once.','*mit Kaels Stimme* Ich hole es gleich wieder ab. Versprochen.':'*in Kael’s voice* I’ll be right back for it. I promise.','*ganz leise* Dann... kommt keiner mehr?':'*very quietly* Then... no one is coming?',
 'Tillas Holzente':'Tilla’s Wooden Duck','Pfandmarke Nummer 47':'Pawn Ticket No. 47','Rosas Haarnadel':'Rosa’s Hairpin','Leeres Namensschild':'Blank Name Tag','Lied der Hebamme':'The Midwife’s Song','Asche des Schuldbuchs':'Ashes of the Ledger','Griets Waage':'Griet’s Scales','Das Schuldbuch':'The Ledger'
});
