// Sunseal · Geheime Bosse: Bilder, Werte, Fähigkeiten und Beute (Rätsel, Ablauf und Auftritte in geheimboss.js)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach sirenen.js, vor monsterbuch.js und elemente.js).
/* Drei freiwillige Gegner, die nur findet, wer ein Rätsel löst. Alle drei sind echt, das Siegel verändert nichts an ihnen:
   gbglocke   Glöckner der Tiefe, Möwenbucht: ein uralter Anglerfisch, sein Köder ist die Glocke einer versunkenen Kirche
   gbstern    Der Sternzähler, Bergpass: ein Riese aus Stein und Messing, der die Sterne zählt
   gbspiegel  Das Spiegelbild im Schwarzen Tümpel, Irrmoor: sieht aus wie Kael oder Kaela gerade aussieht */

/* ---------- Bilder ---------- */
Object.assign(LK,{
  gbglocke:{mon:'gbglocke',dog:1,body:'#1e4a5c',dark:'#06121e'},
  gbstern:{mon:'gbstern',dog:1,body:'#5a5c74',dark:'#14142a'}
});
const gbGross=()=>gbMal(1,170,144,80,84);

// Glocke, die an M hängt: Mitte oben x,y, Größe n, Ausschlag a
function gbGlocke(M,x,y,n,a,hell){
  const br=gbRamp('#b8863c','#1c1220','#fff0b0'),gr=gbRamp('#5a9a80','#10282c','#c8ffe0'),P=(u,v)=>[x+u*n+a*v*n,y+v*n-a*u*n*.4];
  M.v([P(-.36,0),P(.36,0),P(.58,.22),P(.62,.8),P(.76,1.08),P(1,1.32),P(-1,1.32),P(-.76,1.08),P(-.62,.8),P(-.58,.22)],br);
  // Grünspan läuft herunter, in der Mitte ein Band mit Schriftzeichen
  for(const[u,v,h]of[[-.4,.12,.5],[.42,.1,.62]])M.g(...P(u,v),...P(u*1.2,v+h),n*.12,n*.05,gr,null,0);
  for(const v of[.46,.74])M.ln(...P(-.58,v),...P(.58,v),br[2]);for(let i=0;i<4;i++)M.p(...P(-.32+i*.2,.58),br[6]);
  M.ln(...P(-.92,1.32),...P(.92,1.32),br[6],1.4);M.k(...P(0,-.1),n*.2,n*.18,br);
  const[k,l]=P(a*.9,1.52);if(hell){M.k(k,l,n*.44,n*.44,'#1c6a78',null,0);M.k(k,l,n*.33,n*.33,'#6af0e0',null,0)}M.k(k,l,n*.2,n*.2,hell?'#ffffff':'#d8c080',null,0);
}

// Glöckner der Tiefe: ein Maul auf zwei Flossen, darüber hängt das Licht
GB_BILD.gbglocke=function(o,L,pose,fr,sw){
  const M=gbGross(),{st,ca,ru,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#235468','#050c1a','#9ae8e0'),f=gbRamp('#143648','#040a16','#6ab8c0'),ba=gbRamp('#6a8a8c','#122430','#e0fff4'),fl=gbRamp('#1a5a6a','#061220','#8af0e8'),za=gbRamp('#d8e8d8','#2a4048','#ffffff'),gb=gbRamp('#a8a490','#2a2c38','#fffff0'),
    X=st?8:hu?-5:0,Y=hu?2:ca?-3:q,wh=sw?1.8:0,haut=(x,y)=>{const v=gbZ(x>>1,y>>1);return v>.86?-.2:v<.07?.16:0},auf=st||ca?1:hu?.5:.25;
  for(const[a,b]of[[6,16],[36,22],[66,14]])M.k(a,60,b,2.6,'#0a2434',null,0);
  // Schwanz und Rückenflosse, zerfranst
  M.ruck(X*.4,Y*.6);M.v([[-6,34],[-22,14-wh],[-19,28],[-34,24+wh],[-23,38],[-33,52+wh],[-16,46],[-4,48]],fl);for(const[a,b]of[[-20,18],[-31,26+wh],[-30,49+wh]])M.ln(-6,40,a,b,fl[1]);
  M.ruck(X*.7,Y);for(let i=0;i<7;i++){const x=-2+i*6.4,h=11+Math.sin(i*1.3)*4;M.kette([[x+3,6-Math.sin(i*.52)*8,2.2],[x-2,1-Math.sin(i*.52)*8-h*.5,1.4],[x-7+wh*.4,-3-Math.sin(i*.52)*8-h,.5]],f);if(i)M.v([[x-3,6-Math.sin(i*.52)*8],[x-8,0-Math.sin(i*.52)*8-h*.55],[x+1,2-Math.sin(i*.52)*8]],fl,null,0)}
  // hintere Stützflosse
  M.ruck(X*.4,0);M.kette([[8,44,7],[2,52,4.4],[-3,58,3]],f,haut);for(const a of[-10,-5,0,5])M.g(-3,57,a-1,60,1.6,.8,f);
  // Leib
  M.ruck(X*.8,Y);M.k(16,28,28,26,r,haut);M.k(34,24,26,23,r,haut,0);M.k(22,44,24,11,ba,haut,0);
  // Netzreste, Ankerkette und Muscheln, die an ihm festgewachsen sind
  if(!o.zg){const se=gbRamp('#8a7a58','#1c1a20','#e8dcb0');for(const l of[[[-8,20],[4,10],[18,6]],[[-10,32],[4,22],[20,16]],[[-2,8],[4,22],[4,38]],[[10,4],[16,16],[17,32]]])M.kette(l.map(([a,b])=>[a,b,.8]),se,null,0)}
  for(const[a,b,n]of[[2,28,3.4],[-3,36,2.6],[8,36,2.2],[26,8,3],[32,6,2.2],[14,50,2.4]]){M.k(a,b,n,n*.9,gb);M.k(a,b-.4,n*.42,n*.36,'#1a2030',null,0)}
  // Maul: Oberkiefer steht vor, der Unterkiefer klappt herunter
  M.ruck(X,Y);const uk=8+auf*13;
  M.v([[36,20],[58,16],[70,26],[68,30+uk*.5],[62,38+uk*.7],[44,42+uk*.6],[34,38]],'#16040e');M.k(47,31+uk*.4,9,5+auf*5,gbRamp('#6a1c38','#1a0410','#e88a9a'),null,0);
  // Unterkiefer
  M.kette([[28,42,7],[42,43+uk*.62,6.4],[56,41+uk*.72,5],[67,32+uk*.8,3]],r,haut);M.kette([[30,48,3.4],[44,48+uk*.6,3],[57,45+uk*.7,2]],ba,null,0);
  for(const[a,b,h]of[[66,31,12],[60,36,15],[53,38,11],[46,39,13],[39,39,8]])M.v([[a-1.8,b+uk*.7],[a+1.8,b+uk*.7],[a+(a>58?1:0)+.4,b+uk*.7-h]],za);
  // Oberkiefer und Stirn
  M.kette([[28,14,12],[44,11,10.4],[58,14,8],[69,21,4]],r,haut);M.ln(36,26,68,26,r[0]);
  for(const[a,b,h]of[[70,23,11],[64,24,16],[57,23,11],[50,23,14],[43,23,9]])M.v([[a-1.8,b],[a+1.8,b],[a-(a>60?1:0),b+h]],za);
  // Augen: klein und milchig, sie brauchen kein Licht
  for(const[a,b,n]of[[50,9,3.6],[60,11,2.8]]){M.k(a,b,n+1.4,n+1.2,f);if(zu)M.ln(a-n,b,a+n,b+.6,f[0],1.4);else{M.k(a,b,n,n*.94,'#0a141c',null,0);M.k(a+.3,b+.2,n*.72,n*.7,o.zg?'#ff5a7a':'#c8f4e8',null,0);M.p(a-.6,b-1.4,'#ffffff')}}
  for(const[a,b]of[[36,16],[40,6],[30,24],[24,18]])M.k(a,b,1.3,1.1,'#5ae0d0',null,0);
  // Angel mit der Glocke, daran noch ein Stück Glockenseil
  const wx=st?88:ca?52:hu?60:74+(sw?1:0),wy=st?-6:ca?-50:hu?-18:-22-q;
  M.kette([[34,4,3],[36,-16,2.3],[46+(wx-74)*.3,-34+(ca?-10:0),1.9],[62+(wx-74)*.7,wy-14,1.5],[wx,wy-5,1.2]],f);
  M.ln(wx,wy-6,wx,wy,'#c8b080',1.2);gbGlocke(M,wx,wy,ca?14:12.6,(ca?.2:.1)*(fr||sw?1:-1),!zu);
  // vordere Stützflosse
  M.ruck(X*.4,0);M.kette([[24,46,8],[28,53,5],[32,58,3.4]],r,haut);for(const a of[24,30,36,42])M.g(31,57,a,60.4,2,1,r);
  // Tropfen
  M.ruck();for(const[a,b]of[[-14,50],[12,57],[52,59],[70,56]])M.p(a,b+q*2,'#c8fff4',1,2);
  return M.aus(L)};

// Der Sternzähler: behauene Steine, ein Mantel aus Nacht und statt eines Kopfes ein Himmelsglobus
GB_BILD.gbstern=function(o,L,pose,fr,sw){
  const M=gbGross(),{st,ca,hu,zu,q}=gbLage(o,pose,sw),r=gbRamp('#6a6c84','#10101e','#e8ecff'),f=gbRamp('#44465e','#0a0a16','#a8b0d8'),na=gbRamp('#1c2458','#04061a','#8a9aff'),me=gbRamp('#c0924a','#201020','#fff4c0'),X=st?6:hu?-4:0,Y=hu?3:ca?-2:q,s=GB_STEIN,dr=sw?.35:0;
  for(const[a,b]of[[10,14],[38,20],[64,12]])M.k(a,60,b,2.4,'#181830',null,0);
  // Füße: zwei Meilensteine
  M.ruck(X*.3,0);M.v([[18,46],[33,46],[35,60],[13,60]],f,s);M.v([[44,46],[59,46],[63,60],[42,60]],r,s);M.ln(46,52,60,52,f[0]);M.ln(17,53,33,53,f[0]);
  // Mantel hinten
  M.ruck(X*.6,Y*.6);M.v([[20,-14],[58,-14],[70,18],[76+(sw?2:0),50],[66,46],[60,56],[50,49],[38,57],[28,49],[17,56],[12,46],[3-(sw?2:0),51],[10,16]],na);
  // Rumpf aus drei Blöcken
  M.ruck(X*.8,Y);M.v([[24,26],[54,26],[58,48],[21,48]],r,s);M.v([[21,4],[57,4],[56,28],[23,28]],r,s);M.v([[16,-14],[62,-14],[60,6],[19,6]],r,s);M.ln(23,27.4,56,27.4,f[0],1.4);M.ln(20,5.4,59,5.4,f[0],1.4);
  // Mantel vorn, darauf die Sterne, die schon gezählt sind
  M.v([[14,-15],[28,-15],[25,10],[20,34],[14,54],[8,46],[7,20]],na);M.v([[52,-15],[65,-15],[72,18],[73,46],[66,54],[60,34],[55,10]],na);
  for(const[a,b,n]of[[16,-6,1],[12,8,0],[18,16,1],[11,28,0],[14,42,1],[59,-6,0],[64,8,1],[62,22,0],[68,30,1],[66,44,0],[21,2,0]]){M.p(a,b,n?'#ffffff':'#a8b8ff');if(n){for(const[c,d]of[[1,0],[-1,0],[0,1],[0,-1]])M.p(a+c,b+d,'#7a8aff')}}
  // Strichliste auf der Brust: vier Striche, einer quer
  for(let j=0;j<3;j++)for(let i=0;i<5;i++)i<4?M.ln(31+i*2.4,-8+j*11,31+i*2.4,-2+j*11,f[0]):M.ln(29.5,-3+j*11,40,-7+j*11,f[0]);
  for(let i=0;i<3;i++)M.ln(45+i*2.4,14,45+i*2.4,20,f[0]);
  M.kette([[17,-14,2.4],[30,-10,2.2],[48,-10,2.2],[61,-14,2.4]],me);M.k(39,-9,3.6,3.6,me);M.k(39,-9,1.9,1.9,o.zg?'#fff0a0':'#8ac8ff',null,0);
  // Arm hinten mit der Zählschnur
  const za_=(x,y,n,wa)=>{let l=null;for(let i=0;i<n;i++){const a=x+Math.sin(i*.9+wa)*2.4,b=y+i*5.6;if(l)M.ln(...l,a,b,'#c8b080');M.k(a,b,2.1,2.1,i%4===3?me:gbRamp('#8ab8e8','#1a2a5a','#ffffff'));l=[a,b]}};
  M.ruck(X,Y);
  if(ca){M.kette([[18,-8,7],[4,-18,5.4],[-6,-36,4.4]],r,s);M.k(-7,-39,4.8,4.4,r,s);za_(-8,-34,7,dr*4)}
  else{M.kette([[18,-8,7],[6,6,5.4],[0,22,4.4]],r,s);M.k(-1,25,4.8,4.4,r,s);za_(-2,29,5,dr*4)}
  // Kopf: ein Globus aus Messingringen, darin ein Stern
  const kx=42+(st?4:hu?-3:0),ky=-36+(st?3:hu?3:0),R=16;M.v([[33,-14],[36,-22],[48,-22],[51,-14]],me);
  M.k(kx,ky,R+1.6,R+1.6,'#0a0c26',null,0);M.k(kx,ky,R,R,'#141a4a',null,0);M.k(kx-3,ky-4,R*.7,R*.62,'#1e2868',null,0);
  for(const[a,b]of[[-9,-5],[-4,9],[7,-9],[10,4],[-11,4],[2,-12],[5,11]])M.p(kx+a,ky+b,'#c8d8ff');
  const ring=(rx,ry,w,d,ra)=>{const n=40;for(let i=0;i<n;i++){const t=i/n*6.283,a=Math.cos(t)*rx,b=Math.sin(t)*ry;M.k(kx+a*Math.cos(w)-b*Math.sin(w),ky+a*Math.sin(w)+b*Math.cos(w),d,d,Math.sin(t)<0?ra[2]:ra[4],null,0)}};
  ring(R+1,R+1,0,1.5,me);ring(R+3,5.5,-.4+dr,1.3,me);ring(R+2,6.5,1.1-dr,1.1,me);
  if(zu)M.ln(kx-3,ky+1,kx+7,ky+1,'#8ab8ff',1.6);else{const c=o.zg?'#ff9a3a':'#8ac8ff';M.k(kx+2,ky,5.4,5.4,gbMix(c,'#141a4a',.5),null,0);for(const[a,b]of[[9,0],[-9,0],[0,9],[0,-9]])M.v([[kx+2+(b?1.7:0),ky+(a?1.7:0)],[kx+2-(b?1.7:0),ky-(a?1.7:0)],[kx+2+a,ky+b]],c);M.k(kx+2,ky,3.2,3.2,'#ffffff',null,0)}
  for(const w of[-2.3,-1.57,-.84]){const a=Math.cos(w),b=Math.sin(w);M.v([[kx+a*R-b*2.4,ky+b*R+a*2.4],[kx+a*R+b*2.4,ky+b*R-a*2.4],[kx+a*(R+9),ky+b*(R+9)]],me)}
  // Arm vorn mit dem Zeigestab; an der Spitze der Stern, bei dem er gerade ist
  const stab=(a,b,c,d)=>{M.g(a,b,c,d,1.7,1.4,me);M.k(c,d,3.6,3.6,'#3a58c8',null,0);for(const[u,v]of[[7,0],[-7,0],[0,7],[0,-7]])M.v([[c+(v?1.3:0),d+(u?1.3:0)],[c-(v?1.3:0),d-(u?1.3:0)],[c+u,d+v]],'#e8f4ff');M.k(c,d,1.9,1.9,'#ffffff',null,0)};
  if(st){stab(50,8,102,24);M.kette([[60,-8,7.4],[70,4,5.8],[78,14,4.8]],r,s);M.k(80,16,5.2,4.8,r,s)}
  else if(ca){stab(70,-4,82,-62);M.kette([[60,-8,7.4],[73,-14,5.8],[76,-30,4.8]],r,s);M.k(76,-33,5.2,4.8,r,s)}
  else{stab(76,54,86,-28+q);M.kette([[60,-8,7.4],[73,4,5.8],[79,18,4.8]],r,s);M.k(80,21,5.2,4.8,r,s)}
  return M.aus(L)};

/* ---------- Werte ---------- */
Object.assign(EN,{
  gbglocke:{boss:1,real:1,lvS:1,n:'Glöckner der Tiefe',tn:'Glöckner der Tiefe',look:'gbglocke',schau:[24,-6],hp:2500,atk:40,def:15,mag:40,spd:11,xp:120,g:0,lines:['*Die Glocke schlägt, tief unten im Bauch*','*Das Licht geht aus. Dann ist es ganz nah*','*Seewasser läuft aus tausend Zähnen*']},
  gbstern:{boss:1,real:1,lvS:1,n:'Der Sternzähler',tn:'Der Sternzähler',look:'gbstern',hp:2450,atk:40,def:18,mag:39,spd:10,xp:120,g:0,lines:['Vier Millionen und drei. Vier Millionen und vier.','Geh aus dem Licht. Du stehst vor einem.','Nicht reden. Bitte. Nicht reden.']},
  gbspiegel:{boss:1,real:1,person:1,lvS:1,n:'Das Spiegelbild',tn:'Das Spiegelbild',look:'gbspiegel',hp:2350,atk:42,def:15,mag:40,spd:17,xp:120,g:0,lines:['Habt keine Angst. Ich bin da.','Ich habe noch nie einen Unschuldigen getroffen.','Es war dunkel. Ich war das Licht.']}
});
Object.assign(LORE,{
  gbglocke:['Wer am Strand eine Glocke unter Wasser hört, soll beten und nicht hinsehen.','Vor hundert Jahren nahm das Meer ein ganzes Dorf. Er hat die Glocke behalten und jede Nacht geläutet, damit die Toten heimfinden. Jetzt läutet niemand mehr.'],
  gbstern:['Ein heidnischer Götze aus Stein. Er behauptet, die Sterne gehörten niemandem.','Jemand hat ihm einmal aufgetragen, auf die Sterne aufzupassen. Er hat sie jede Nacht gezählt, damit keiner fehlt. Seit jener Nacht fehlt einer.'],
  gbspiegel:['Im schwarzen Wasser wohnt ein Dämon, der sich das Gesicht seiner Opfer leiht.','Im Teich war sonst niemand.']
});
Object.assign(FAEH,{
  gbglocke:[{gross:1,n:['Glockenschlag der Tiefe','Toll of the Deep'],a:'alle',mag:1,m:1.55,el:'eis',fx:'flut',c:['#8af0e8','#1a5a6a'],v:['lässt die Glocke schwingen. Weit draußen antwortet das Meer.','sets the bell swinging. Far out, the sea answers.']},
    {gross:1,n:['Ein Bissen','One Bite'],a:'hieb',m:2.5,sauge:.5,fx:'klaue',c:['#d8e8d8','#6a1c38'],v:['hängt sein Licht dicht vor jemandes Gesicht.','dangles its light right in front of someone’s face.']},
    {n:['Lockendes Licht','Luring Light'],a:'stat',alle:1,st:['blind',.45,2],fx:'nebel',c:['#6af0e0','#0a2434']},
    {n:['Zahnreihe','Row of Teeth'],a:'hieb',m:1.45,b:['mark',2],fx:'klaue',c:['#d8e8d8']},
    {n:['Grundsee','Ground Swell'],a:'alle',mag:1,m:.8,fx:'flut',c:['#4a9ab8','#c8fff4']},
    {n:['Lichter aus','Lights Out'],a:'alle',mag:1,m:.95,el:'dunkel',b:['schwach',2],ph:2,fx:'finster',c:['#2a6a7a','#050c1a']}],
  gbstern:[{gross:1,n:['Sieben auf einmal','Seven at Once'],a:'alle',mag:1,m:1.6,el:'licht',fx:'saeule',c:['#cfe0ff','#3a58c8'],v:['zeigt nach oben. Sieben Sterne lösen sich vom Himmel.','points upward. Seven stars come loose from the sky.']},
    {n:['Meilenstein','Milestone'],a:'hieb',m:1.5,fx:'wucht',c:['#a8b0d8']},
    {n:['Sternschnuppe','Shooting Star'],a:'wurf',mag:1,m:1.35,el:'licht',c:['#e8f4ff','#8ac8ff']},
    {n:['Zeigestab','Pointer'],a:'hieb',m:.85,mal:2,fx:'hieb',c:['#fff4c0']},
    {n:['Ruhe!','Silence!'],a:'alle',mag:1,m:.6,weg:1,fx:'welle',c:['#cfe0ff']},
    {n:['Steinerner Mantel','Mantle of Stone'],a:'selbst',b:['def',2],g:.6,c:['#8a9aff']},
    {n:['Schwere der Nacht','Weight of the Night'],a:'stat',alle:1,b:['schwach',2],ph:2,fx:'finster',c:['#3a58c8','#04061a']}],
  gbspiegel:[{gross:1,n:['Dein eigener Schlag','Your Own Blow'],a:'hieb',m:2.7,el:'dunkel',fx:'hieb',c:['#c8f0ff','#1a2438'],v:['holt aus, genau wie Kael.','draws back, exactly like Kael.']},
    {gross:1,n:['Alle deine Gesichter','All Your Faces'],a:'alle',mag:1,m:1.5,ph:2,el:'dunkel',fx:'finster',c:['#c8f0ff','#0a1020'],v:['tritt zurück ins Wasser. Von allen Seiten tritt es wieder heraus.','steps back into the water. It steps out again on every side.']},
    {n:['Gespiegelter Hieb','Mirrored Strike'],a:'hieb',m:1.45,fx:'hieb',c:['#c8f0ff']},
    {n:['Falsches Licht','False Light'],a:'alle',mag:1,m:.8,el:'licht',fx:'saeule',c:['#e8f4ff','#8aa0c0']},
    {n:['Ich habe es richtig gemacht','I Did the Right Thing'],a:'heil',eigen:1,h:.07,max:2,c:['#c8f0ff']},
    {n:['Schwarzes Wasser','Black Water'],a:'wurf',mag:1,m:1.2,b:['schwach',2],fx:'flut',c:['#3a4a68','#0a1020']},
    {n:['Zweimal du','Twice You'],a:'hieb',m:.95,mal:2,ph:2,fx:'hieb',c:['#c8f0ff','#ffffff']}]
});
for(const id of['gbglocke','gbstern','gbspiegel'])for(const f of FAEH[id]){I18N_D[f.n[0]]??=f.n[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}
Object.assign(PHASE,{gbglocke:['Die Glocke verstummt. Unter seiner Haut gehen tausend kleine Lichter an.'],gbstern:['Er hat aufgehört zu zählen. Am Himmel hat er noch nie aufgehört.'],gbspiegel:['Das Spiegelbild lächelt. Kael lächelt nicht.']});
Object.assign(BOSSRUF,{gbglocke:['*Drei Schläge. Pause. Drei Schläge.*','*Die Glocke klingt nur noch wie eine Glocke*'],gbstern:['Wo war ich? ...Wo war ich?','Eins... Eins... Eins...'],gbspiegel:['Du darfst jetzt aufhören. Aber du hörst nie auf.','Wer von uns beiden steht jetzt auf?']});
Object.assign(BA_FARBE,{gbglocke:['#8af0e8','#0a2c3c'],gbstern:['#cfe0ff','#1c2468'],gbspiegel:['#c8f0ff','#101828']});
Object.assign(I18N_D,{
  'Glöckner der Tiefe':'Bellringer of the Deep','Der Sternzähler':'The Star Counter','Das Spiegelbild':'The Reflection',
  '*Die Glocke schlägt, tief unten im Bauch*':'*The bell tolls, deep down in its belly*','*Das Licht geht aus. Dann ist es ganz nah*':'*The light goes out. Then it is very close*','*Seewasser läuft aus tausend Zähnen*':'*Seawater runs from a thousand teeth*',
  'Vier Millionen und drei. Vier Millionen und vier.':'Four million and three. Four million and four.','Geh aus dem Licht. Du stehst vor einem.':'Step out of the light. You’re standing in front of one.','Nicht reden. Bitte. Nicht reden.':'No talking. Please. No talking.',
  'Habt keine Angst. Ich bin da.':'Don’t be afraid. I’m here.','Ich habe noch nie einen Unschuldigen getroffen.':'I have never struck an innocent man.','Es war dunkel. Ich war das Licht.':'It was dark. I was the light.',
  'Wer am Strand eine Glocke unter Wasser hört, soll beten und nicht hinsehen.':'Whoever hears a bell beneath the water should pray and not look.',
  'Vor hundert Jahren nahm das Meer ein ganzes Dorf. Er hat die Glocke behalten und jede Nacht geläutet, damit die Toten heimfinden. Jetzt läutet niemand mehr.':'A hundred years ago the sea took a whole village. He kept the bell and rang it every night so the dead could find their way home. Now nobody rings it.',
  'Ein heidnischer Götze aus Stein. Er behauptet, die Sterne gehörten niemandem.':'A heathen idol of stone. It claims the stars belong to no one.',
  'Jemand hat ihm einmal aufgetragen, auf die Sterne aufzupassen. Er hat sie jede Nacht gezählt, damit keiner fehlt. Seit jener Nacht fehlt einer.':'Someone once told him to look after the stars. He counted them every night to make sure none was missing. Since that night, one is.',
  'Im schwarzen Wasser wohnt ein Dämon, der sich das Gesicht seiner Opfer leiht.':'In the black water lives a demon that borrows the faces of its victims.','Im Teich war sonst niemand.':'There was nobody else in the pool.',
  'Die Glocke verstummt. Unter seiner Haut gehen tausend kleine Lichter an.':'The bell falls silent. Beneath its skin a thousand little lights come on.','Er hat aufgehört zu zählen. Am Himmel hat er noch nie aufgehört.':'He has stopped counting. He has never stopped before.','Das Spiegelbild lächelt. Kael lächelt nicht.':'The reflection smiles. Kael does not.',
  '*Drei Schläge. Pause. Drei Schläge.*':'*Three tolls. Silence. Three tolls.*','*Die Glocke klingt nur noch wie eine Glocke*':'*The bell only sounds like a bell now*','Wo war ich? ...Wo war ich?':'Where was I? ...Where was I?','Eins... Eins... Eins...':'One... One... One...',
  'Du darfst jetzt aufhören. Aber du hörst nie auf.':'You can stop now. But you never stop.','Wer von uns beiden steht jetzt auf?':'Which of us gets up now?'
});

/* ---------- Beute ----------
   Keine Flüche, dafür Regeln, die sonst niemand bricht. Die Wirkungen der Schmuckstücke stehen in geheimboss.js. */
Object.assign(EQ,{
  gbstummeglocke:{n:'Stumme Glocke',s:'r',who:FQ_ALLE,def:6,mag:6,gfx:'unterbricht einmal je Kampf einen angekündigten Angriff'},
  gbsiebenstern:{n:'Der siebte Stern',s:'r',who:FQ_ALLE,atk:5,mag:5,gfx:'jede siebte Handlung der Gruppe trifft doppelt'},
  gbstillerspiegel:{n:'Splitter des Teichs',s:'r',who:FQ_ALLE,def:4,spd:5,gfx:'wirft ein Drittel jedes Treffers zurück'},
  gbglockenhammer:{n:'Glockenschläger',s:'w',who:['brann'],atk:26,mag:4,def:3,spd:-1,v:{t:'hammer',k:'gbglocke',c:'#b8863c',fx:'#8af0e8',glow:'#6af0e0'}},
  gbsternstab:{n:'Zeigestab des Zählers',s:'w',who:['lyra','ivette','morla','hasel'],atk:4,mag:26,spd:2,v:{t:'stab',k:'gbstern',c:'#c0924a',o:'#cfe0ff',fx:'#cfe0ff',glow:'#8ac8ff'}},
  gbstilleswasser:{n:'Stilles Wasser',s:'w',who:['kael'],atk:26,mag:6,spd:3,v:{t:'klinge',k:'gbwasser',c:'#2a3a58',fx:'#c8f0ff',glow:'#c8f0ff'}}
});
for(const k of['gbstummeglocke','gbsiebenstern','gbstillerspiegel','gbglockenhammer','gbsternstab','gbstilleswasser'])RZ_NO.add(k);
Object.assign(I18N_D,{'Stumme Glocke':'Silent Bell','unterbricht einmal je Kampf einen angekündigten Angriff':'interrupts one announced attack per battle','Der siebte Stern':'The Seventh Star','jede siebte Handlung der Gruppe trifft doppelt':'every seventh action of the party deals double damage',
  'Splitter des Teichs':'Shard of the Pool','wirft ein Drittel jedes Treffers zurück':'returns a third of every hit','Glockenschläger':'Bell Striker','Zeigestab des Zählers':'The Counter’s Pointer','Stilles Wasser':'Still Water'});
// Hammer: die kleine Schwester der Glocke, quer auf einem Stiel aus Treibholz
SW_BILD.gbglocke=function(M,v){const b=smR('#b8863c','#2a1420','#fff0b0'),g=smR('#5a9a80','#10282c','#c8ffe0');smStiel(M,19,'#6a6258',smR('#7a8a80'));
  M.dv([[15,-8.4],[22.6,-8.8],[21.6,-4],[20.8,2.6],[19.8,5],[17.6,5],[16.6,2.6],[15.8,-4]],b,{rand:1,h:.6});M.dl(14.8,-8.4,22.8,-8.8,'#fff0b0');M.dl(16,-4,21.4,-4,b[2]);M.dl(16.6,1.6,20.6,1.6,b[2]);M.ds([[21.6,-6,.6],[20.8,-1,.4]],g,{h:.6});M.dk(18.8,-10,1.4,1.4,smR(v.glow,'#1c6a78','#ffffff'),{rand:1,h:.66});M.dk(18.6,6,1.2,1.2,b,{rand:1,h:.6})};
// Stab: oben ein kleiner Himmelsglobus, darin der Stern
SW_BILD.gbstern=function(M,v){smSchaft(M,'#1c2458',1,smGold);M.k(3.5,-6,5.4,5.2,smR('#1c2468','#04061a','#6a8aff'),{rand:1,h:.6});for(let i=0;i<30;i++){const a=i*Math.PI/15;M.k(3.5+Math.cos(a)*6.4,-6+Math.sin(a)*6.2,.7,.7,smGold,{h:.66-Math.sin(a)*.2});M.k(3.5+Math.cos(a)*7.4*.9-Math.sin(a)*1.6,-6+Math.cos(a)*2.4+Math.sin(a)*2.2,.6,.6,smGold,{h:.6})}
  for(const[a,b]of[[3.4,0],[-3.4,0],[0,3.6],[0,-3.6]])M.v([[3.5+(b?.9:0),-6+(a?.9:0)],[3.5-(b?.9:0),-6-(a?.9:0)],[3.5+a,-6+b]],'#e8f4ff');M.p(3,-7,'#ffffff',2,2);for(const y of[8,13,25])M.p(3,y,'#cfe0ff',2,1)};
// Schwert: eine Klinge wie dunkles Glas, in der Mitte läuft das Licht wie auf Wasser
SW_BILD.gbwasser=function(M,v){smKlinge(M,{L:29,hw:2,c:'#3a4c70',edge:'#e8fbff',bis:'#8ab8d8',form:(q,u)=>1+Math.sin(u*.8)*.09,mitte:(q,u)=>Math.sin(u*.55)*.3,tx:(u,e,q)=>Math.abs(e-Math.sin(u*.9)*.5)<.4&&q<.86?v.glow:null});const s=smR('#8a94ac','#141828','#ffffff');SM_HEFT.wide(M,s);M.dk(3,0,1.5,1.5,smR('#c8f0ff','#2a3a58','#ffffff'),{rand:1,h:.66});smGriff(M,'#1c2438',s)};
