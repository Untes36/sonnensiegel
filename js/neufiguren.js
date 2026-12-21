// Sunseal · Eigene Bilder für Livia (die Mondlose), Schwester Nyra und Tarek: Porträts, Kartenfigur und Kampfbild
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach saat.js, vor abspann.js).
// Alles selbst gezeichnet. Die Porträts nutzen die Haken backF/frontF/postF in portMake (js/welt.js).

/* ---------- Haare: lang und fließend (Livia, die Mondlose) ---------- */
function haarFliessend(D,wehen){
  const{R,E,T,Ln,cx,hb,hs,hh}=D,t=wehen?performance.now()/420:0;
  E(cx,22,20,17,hb);
  R(10,22,12,38,hb);R(42,22,12,38,hb);
  R(44,26,9,34,hs);R(10,40,3,20,hs);
  // Strähnen, die nach unten auslaufen (bei der Mondlosen wehen sie)
  for(let i=0;i<4;i++){const w=wehen?Math.round(Math.sin(t+i*1.7)*2):0;
    T(9+i*3,56,13+i*3,56,7+i*3+w,61,i%2?hs:hb);T(43+i*3,56,47+i*3,56,48+i*3+w,61,i%2?hs:hb)}
  if(wehen){for(let i=0;i<3;i++){const w=Math.sin(t*1.3+i*2.1)*3;Ln(9,30+i*9,4+w,36+i*9,hs);Ln(55,28+i*10,60-w,34+i*10,hs)}}
  Ln(13,26,12,52,hh);
}
function ponyFliessend(D){
  const{E,T,Ln,P,R,cx,hb,hs,hh}=D;
  E(cx,13,18,6,hb,(x,y)=>y<=15);
  // Mittelscheitel, die Haare fallen links und rechts über die Stirn
  T(32,10,13,15,14,40,hb);T(32,10,51,15,50,40,hb);T(13,15,20,15,12,50,hb);T(44,15,51,15,53,50,hb);
  T(33,11,46,15,44,28,hs);R(47,18,3,26,hs);
  Ln(31,10,22,20,hh);Ln(30,11,19,26,hh);Ln(34,10,40,14,hh);P(32,10,hs);P(32,11,hs);R(15,20,1,18,hh);
}

/* ---------- Haare: kurz und schief geschnitten (Nyra) ---------- */
function haarNyra(D){
  const{E,R,cx,hb,hs}=D;
  E(cx,21,18,14,hb);R(13,20,6,10,hb);R(44,20,8,26,hb);R(47,24,5,22,hs);
}
function ponyNyra(D){
  const{E,T,Ln,R,P,cx,hb,hs,hh}=D;
  E(cx,13,18,5,hb,(x,y)=>y<=15);
  // links kurz rasiert, rechts eine lange Strähne bis zum Kinn
  R(15,15,3,8,adj(hb,.8));for(let y=16;y<23;y+=2)P(16,y,hs);
  T(20,11,50,13,47,42,hb);T(30,12,50,14,49,46,hs);T(20,11,32,12,22,18,hb);
  Ln(24,10,40,12,hh);Ln(36,13,44,30,hh);Ln(41,14,47,38,hh);
}

/* ---------- Haare: hinten zusammengebunden (Tarek) ---------- */
function haarTarek(D){
  const{E,R,T,Ln,P,cx,hb,hs,hh}=D;
  E(cx,21,18,14,hb);R(14,18,4,12,hb);R(46,18,4,12,hs);E(cx+6,27,10,6,hs);
  // Zopf über der rechten Schulter
  T(45,30,56,30,52,59,hb);T(51,31,56,31,53,58,hs);Ln(48,33,51,55,hh);R(47,30,7,2,'#5a3a2a');P(49,30,'#8a6a4a');
}
function ponyTarek(D){
  const{E,T,Ln,R,P,cx,hb,hs,hh}=D;
  E(cx,13,18,5,hb,(x,y)=>y<=15);R(16,13,32,3,hb);
  // nach hinten gestrichen, eine Strähne fällt über das linke Auge
  for(const[x,y]of[[20,14],[27,13],[35,13],[41,14]])Ln(x,y,x+3,y-4,hh);
  T(22,13,30,13,20,30,hb);T(24,14,29,14,22,28,hs);Ln(23,15,21,26,hh);
  R(15,15,3,10,hb);R(46,15,3,10,hs);P(18,16,hh);
}

/* ---------- Zusätze nach dem Gesicht ---------- */
function mondloseZier(D){
  const{P,R,Ln,E,T,cx,ex,talk}=D,t=performance.now();
  // schwarze Tränenspuren
  for(const x of[cx-8,cx+7]){Ln(x,35,x+(x<cx?-1:1),43,'#24183a');P(x,44,'#3a2a5a')}
  // Stirnreif mit schwarzer Mondsichel
  Ln(14,15,cx,12,'#cfc8e0');Ln(cx,12,50,15,'#cfc8e0');
  E(cx,8,5,5,'#e8e0ff');E(cx+2,7,4.4,4.4,'#0a0614');P(cx-4,6,'#ffffff');P(cx,11,'#b8a8e8');
  // glühende Augen ohne Pupille: das Weiß wird fahl
  const G=D.G;for(let y=26;y<36;y++)for(let x=18;x<46;x++)if(G[y][x]==='#ffffff')G[y][x]='#d8d0f0';
  // Schattenfetzen, die vom Kragen aufsteigen
  for(let i=0;i<5;i++){const s=Math.sin(t/300+i*1.3)*2;P(10+i*11+s,50-((t/60+i*7)%10),'#3a2a5a')}
  if(ex==='wuetend'&&!talk)R(cx-3,D.F.ey+15,6,1,'#24183a');
}
function liviaZier(D){
  const{P,E,cx}=D;
  // eine weiße Mondblume im Haar
  for(const[dx,dy]of[[0,-2],[2,0],[0,2],[-2,0]])E(17+dx,14+dy,1.4,1.4,'#f4f0ff');E(17,14,1,1,'#e8c860');P(18,13,'#ffffff');
}
function nyraZier(D){
  const{R,P,Ln,E,T,G,cx,sk}=D;
  // roter Farbstreifen quer über die Augen (Zeichen der Letzten Dämmerung)
  const st='#8a1830';for(let y=D.F.ey-1;y<=D.F.ey+5;y++)for(let x=16;x<49;x++){const v=G[y]&&G[y][x];if(v===sk||v===D.skD)G[y][x]=y===D.F.ey-1||y===D.F.ey+5?adj(st,1.25):st}
  // Kapuze liegt hinten auf den Schultern
  E(14,51,9,4,'#1e0e26');E(50,51,9,4,'#1e0e26');Ln(6,50,20,48,'#3a1a4a');Ln(44,48,58,50,'#3a1a4a');
  // Anhänger aus schwarzem Glas
  Ln(26,47,cx,53,'#8a7a6a');Ln(38,47,cx,53,'#8a7a6a');T(cx-3,53,cx+3,53,cx,60,'#0a0612');Ln(cx-1,54,cx,58,'#6a5aa0');P(cx-2,53,'#c8b8ff');
  // kleiner Glassplitter am Ohr
  T(46,36,48,36,47,41,'#0a0612');P(47,37,'#c8b8ff');
}
function tarekZier(D){
  const{P,Ln,cx}=D,cy=55;
  // das zerbrochene Siegel an einer Lederschnur: oben rechts fehlt ein Stück
  Ln(25,47,cx-1,cy-4,'#5a3a2a');Ln(39,47,cx+1,cy-4,'#5a3a2a');
  for(let y=cy-4;y<=cy+4;y++)for(let x=cx-4;x<=cx+4;x++){const dx=x-cx,dy=y-cy,r=dx*dx+dy*dy;if(r>18)continue;
    if(dx>0&&dy<0&&-dy<dx*2.2)continue;P(x,y,r>9?'#b07a14':r>2?'#e0a82c':'#fff0a0')}
  Ln(cx,cy-1,cx-2,cy+2,'#5a3a08');Ln(cx-2,cy+2,cx-1,cy+4,'#5a3a08');
  // der abgebrochene Splitter hängt daneben
  P(cx+5,cy-3,'#e0a82c');P(cx+6,cy-3,'#b07a14');P(cx+6,cy-2,'#e0a82c');
}

/* ---------- Gesichter ---------- */
Object.assign(PFACE,{
 mondlose:{eye:'lash',iris:'#cfc0ff',hs:'fliessend',ey:28,ex:7,fem:1,backF:D=>{const{E,cx}=D;E(cx,20,30,30,'#3a2e5a');E(cx,20,28,28,'#0c0818');haarFliessend(D,1)},frontF:ponyFliessend,postF:mondloseZier},
 livia:{eye:'lash',iris:'#9aa0b0',hs:'fliessend',ey:28,ex:7,fem:1,old:1,backF:D=>haarFliessend(D,0),frontF:ponyFliessend,postF:liviaZier},
 nyra:{eye:'sly',iris:'#e08a4a',hs:'nyra',ey:28,ex:7,fem:1,smirk:1,backF:haarNyra,frontF:ponyNyra,postF:nyraZier},
 tarek:{eye:'sharp',iris:'#6a8a5a',hs:'tarek',ey:28,ex:7,jaw:1,scar:1,stub:1,backF:haarTarek,frontF:ponyTarek,postF:tarekZier}
});

/* ---------- Aussehen auf Karte und im Dialog ---------- */
LK.mondlose={hair:'#241a34',hs:'long',fem:1,skin:'#a89cc4',a:{t:'robe',c:'#120a1e',trim:'#6a5aa0',sash:'#2a1e44'},cape:'#07040e',legs:'#120a1e'};
LK.livia={hair:'#4a3e48',hs:'long',fem:1,skin:'#e4cdbd',a:{t:'robe',c:'#3a3c5a',trim:'#9aa0c0',sash:'#5a5a7a'},legs:'#3a3c5a',boots:'#2a2430'};
LK.nyra={hair:'#16101c',hs:'long',hmid:1,fem:1,skin:'#e2c2aa',a:{t:'robe',c:'#1c1020',trim:'#8a1830',sash:'#0a0612'},cape:'#2a1430',w:{t:'stab',c:'#1a1220',o:'#c8b8ff'}};
LK.tarek={...LK.tarek,hs:'tied',bseal:1,scarf:'#3a3036'};
PORT.Livia='livia';PORT['Die Mondlose']='mondlose';PORT['Schwester Nyra']='nyra';PORT.Nyra='nyra';
// Nyras Figur auf der Karte (vorher eine allgemeine Kultistin)
{const alt=fraktionEnts;fraktionEnts=function(){const a=alt();for(const e of a)if(e&&e.id==='nyra')e.look='nyra';return a}}

/* ---------- Die Mondlose im Kampf: eigenes, großes Kampfbild ---------- */
LK.mondloseK={mon:'mondlose',dog:1,body:'#120a1e',dark:'#07040e'};
Object.assign(EN.mondlose,{look:'mondloseK',sz:3,sk:'mond'});
