// Sunseal · Werwolf als Gegner: fein gezeichnet, für den Kampf und für Auftritte auf der Karte
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach gegnerbilder.js und helden.js). Werte und Texte stehen in nachtwesen.js.
// Mitte ist x=40, der Boden y=60; er schaut nach rechts. Um den Hals trägt er noch den Kreis aus Wurzeln.
function gbWerwolf(o,L,pose,fr,sw){
  const M=gbMal(1),{st,ca,ru,hu,zu,q}=gbLage(o,pose,sw),t=GB_FELL,alt=o.alt,
    r=gbRamp(o.body,'#0e0814',alt?'#f4f4ff':'#ffd8a8'),f=gbRamp(gbMix(o.body,'#100a1c',.48),'#0a0612','#a890a0'),be=gbRamp(gbMix(o.body,alt?'#ffffff':'#d8b48a',.42),'#1c1018'),
    mä=gbRamp(gbMix(o.body,alt?'#d8dcec':'#1a1018',alt?.35:.42),'#0a0610',alt?'#ffffff':'#b89880'),ho=gbRamp('#4a4266','#120c1e','#b0a8d8'),kr='#f0e6d0',X=st?5:hu?-4:0,Y=(hu?2:0)+q,ff=fr?1:0,ge=ru&&fr?3:0;
  const krallen=(x,y,dx,dy,l,d=1)=>{const n=Math.hypot(dx,dy)||1,u=dx/n,v=dy/n;for(const e of[-3,-1,1.2,3.2]){const a=x-v*e*1.25,b=y+u*e*1.25;M.g(a-u*1.6,b-v*1.6,a+u*.6,b+v*.6,1.4,1.1,r);M.kette([[a+u*1.4,b+v*1.4,.7],[a+u*l*.7-v*e*.1,b+v*l*.7+u*e*.1,.6],[a+u*l+(d?.6:0),b+v*l,.5]],kr,null,0)}};
  // Rute
  M.kette([[25,40,2.6],[17,40+q,3.8],[11,46+q*2,3.6],[8,54,1]],r,t);for(const[a,b,c,d]of[[17,42,12,50],[13,46,7,51],[20,38,13,38]])M.kette([[a,b+q,1.8],[c,d+q,.5]],mä,null,0);
  // hinteres Bein und hinterer Arm
  M.kette([[37,41,5.4],[46+ge,46,3.6]],f,t);M.kette([[46+ge,46,3],[42+ge,53,2]],f);M.kette([[42+ge,53,2],[48+ge,58.4,1.9]],f);for(const a of[0,2,4])M.p(47+ge+a,59.4,'#a89c88');
  M.ruck(X,Y);
  if(ca){M.kette([[50,22,4.4],[60,27,3.4],[66,20,2.6]],f,t);krallen(67,18,.4,-1,5)}
  else{M.kette([[50,22,4.6],[59,30,3.6],[64,36,2.8]],f,t);M.k(65,37,3,2.8,f);krallen(66,38.6,.5,1,5.4)}
  // Rumpf: schmale Hüfte, gewaltiger Brustkorb, runder Rücken
  M.kette([[31,38-q,6.4],[35,29,8.2],[43,21,9.6]],r,t);M.k(44,23,8.8,9.4,r,t,0);
  M.kette([[50,20,4],[48,28,3.8],[42,35,2.6],[36,40,1.6]],be,t,0);
  for(const[a,b,c,d]of[[44,27,50,26],[43,31,48,31],[40,35,45,35]])M.ln(a,b,c,d,be[1]);M.ln(48,18,47,34,be[2]);
  // zerrissene Hose mit Strick
  M.ruck();
  // vorderes Bein: Schenkel, Sprunggelenk, Pfote
  M.kette([[31,42,6.8],[38-ge,48,4.4]],r,t);M.kette([[38-ge,48,3.6],[31-ge,53.6,2.3]],r,t);M.kette([[31-ge,53.6,2.3],[37-ge,58.2,2.2]],r);M.k(38-ge,58.4,3.4,1.9,r);
  for(const a of[0,2.4,4.6])M.kette([[37.4-ge+a,59,.8],[39-ge+a,59.8,.5]],kr,null,0);M.kette([[30-ge,54,1.4],[26-ge,51,.5]],mä,null,0);
  M.v([[24,36],[40,37],[44,43],[42,47],[39,45],[36.6,50],[33,46],[29,49.6],[26,45],[24,47]],ho,(x,y)=>(x+(y>>1))%5===0?-.16:0);M.kette([[24.6,37,.9],[33,39.4,1],[41,38,.9]],gbRamp('#a07a48'));M.kette([[36,39.4,.8],[37.6,44,.5]],'#a07a48',null,0);M.p(30,42,ho[0],1,3);M.p(35,43,ho[0],1,2);
  M.ruck(X,Y);
  // Mähne über Rücken und Nacken, Büschel für Büschel
  for(const[a,b,c,d]of[[28,31,19,30],[30,26,20,23],[33,21,23,15],[37,16,28,8],[42,13,34,3],[46,11,41,0]])M.kette([[a+3,b+2,4],[(a+c)/2,(b+d)/2,2.8],[c-ff,d+(sw?.6:0),.5]],mä,t,0);
  // Kopf
  if(ca){
    M.v([[43,9],[47,6],[37,0]],f);M.k(49,9.6,6.2,5.8,r,t);M.kette([[51,8,4],[55,1,2.9],[58,-5,2]],r,t);M.kette([[53.6,10,2.2],[59.6,4,1.7],[62.6,-.6,1]],r);
    M.v([[54.6,6],[60.6,1.6],[60.6,-4],[57.6,0]],'#6a1420');for(const[a,b]of[[59.4,-3],[58,.6],[61.4,0],[59.8,3]])M.p(a,b,'#fff8e8',1,2);M.kette([[56.4,5,1],[59.4,1,.7]],'#d8606a',null,0);
    M.p(58,-8,'#120a10',3,2);M.v([[45,8],[50,5],[42,-4]],r);M.v([[45.6,6],[48,4.8],[43.4,-1]],'#8a4a4c');M.ln(51,7,53,5,'#140a0c',1);M.kette([[46,14,3],[43,20,2],[43,25,.5]],mä,t)}
  else{const kx=st?2:0,ky=st?2:0;M.ruck(X+kx,Y+ky);
    M.v([[52,6],[56,5],[55,-6]],f);
    for(const[a,b,c,d]of[[48,16,42,24],[50,18,47,27],[53,19,53,27]])M.kette([[a,b,3.6],[(a+c)/2,(b+d)/2,2.8],[c,d,.6]],mä,t);
    M.k(53,12,6.8,6.2,r,t);
    // Rachen: Unterkiefer zuerst, dann Schnauze mit Lefzen
    const o_=st?4:1.6;M.kette([[55,17,2.6],[63,18.4+o_,1.9],[66,18+o_,1]],r);M.v([[56,15],[67.4,15.6],[66,18+o_],[58,17.4+o_*.6]],'#6a1420');if(st)M.kette([[59,19.4,1.2],[65,20.4,.8]],'#d8606a',null,0);
    M.kette([[55,12,4.4],[62,12.6,3.2],[67.4,13.2,2.3]],r,t);M.kette([[57,10,1.2],[66,11,.8]],be[4],null,0);
    for(const a of[59,62,65.4])M.kette([[a,15,.8],[a+.2,17.4,.5]],'#fff8e8',null,0);for(const a of[60.6,64])M.kette([[a,18+o_,.7],[a,16.4+o_,.5]],'#fff8e8',null,0);
    M.k(69,12,1.7,1.4,'#120a10',null,0);M.p(68.4,11,'#8a7a88');M.ln(60,9.6,62,11,r[1]);M.ln(62.6,9.8,64,11.2,r[1]);
    // Auge unter schwerer Braue
    if(zu){M.ln(55,10,58.6,11,'#120a10')}else{M.v([[54.4,8.6],[59.6,10.6],[58.6,12.4],[55,11.6]],'#120a10');M.k(57,10.8,1.8,1.1,'#ffc21e',null,0);M.p(57,10.4,'#fff6c0');M.p(58,10.6,'#2a0c04',1,1)}
    M.kette([[52.6,7.6,1.4],[57,8.4,1.2],[60,10,.6]],mä,null,0);
    // vorderes Ohr und Backenfell
    M.v([[46.4,9.4],[52,6],[46,-6]],r,t);M.v([[47.6,7.4],[50.2,5.8],[47,-2]],'#8a4a4c');M.kette([[48.4,8,.9],[48,4,.5]],be[4],null,0);
    if(alt)M.v([[45.6,-3],[47.6,-1],[45,1]],f[0]);
    M.kette([[51,16,2.8],[47,20,1.8],[45,24,.5]],r,t);if(alt){M.ln(59,8,62,14,'#e0b0a8');M.kette([[60,20,1.4],[60,25,.5]],be,null)}
    M.ruck(X,Y)}
  // Kreis aus Wurzeln am Hals
  M.k(49,29.4,2.8,2.8,gbRamp('#8a6438'));M.k(49,29.4,1.3,1.3,r[1],null,0);M.kette([[45,22,.6],[47,27,.6]],'#6a4826',null,0);M.p(51,27,'#7ab45a');
  // vorderer Arm
  M.k(39,24,6.6,6.4,r,t);
  if(st){M.kette([[39,24,5.6],[51,25,4.4],[62,27,3.4]],r,t);M.kette([[48,27,2.4],[45,33,.6]],mä,t);M.k(64,27.4,3.8,3.6,r);krallen(66.4,28,1,.24,8)}
  else if(ca){M.kette([[39,24,5.6],[34,34,4.2],[43,38,3.2]],r,t);M.kette([[34,36,2.2],[28,38,.6]],mä,t);M.k(45,38,3.4,3.2,r);krallen(46.6,37,1,-.5,5.6)}
  else{M.kette([[39,24,5.6],[41,34,4.4],[49,41,3.4]],r,t);M.kette([[41,35,2.4],[35,38,.6]],mä,t);M.k(51,42.4,3.6,3.4,r);krallen(52.4,44.4,.55,1,6.4)}
  for(const[a,b]of[[36,21],[39,19.6],[42,21]])M.p(a,b,r[5],2,1);if(alt){M.ln(36,24,40,28,'#e0b0a8');M.ln(39,23,42,26,'#e0b0a8')}
  return M.aus(L);
}
GB_BILD.werwolf=gbWerwolf;
// Auf der Karte (Auftritte am Waldrand): geduckt auf zwei Beinen, die Arme hängen; schaut nach rechts
function heKarteWerwolf(o){
  const key='werwolf'+JSON.stringify(o);let k=HE_KC.get(key);if(k)return k;
  const L=[],M=heBlatt(L),r=heRamp(gbMix(o.body,'#ffd8a8',.08),'#0e0814'),f=heRamp(gbMix(o.body,'#100a1c',.45),'#0a0612'),be=heRamp(gbMix(o.body,o.alt?'#ffffff':'#d8b48a',.42),'#1c1018'),ho=heRamp('#4a4266','#120c1e'),g=o.fr===1?1:o.fr===2?-1:0;
  M.s([[4.6,16,1.1],[1.6,17.6,1.5],[.4,20.6,.6]],r,{h:.5});
  M.s([[9,17,1.7],[10.6+g,19.6,1.1],[9.6+g,22,1]],f);M.p(9+g,23,f[3],3,1);M.s([[11.4,10.6,1.5],[13.6,14,1.1],[14,16.6,.9]],f);M.p(14,17,'#d8d0bc',1,2);
  M.s([[6,16,2.4],[7.4,12,3.2],[9.4,9,3.4]],r,{h:.54});M.s([[11,9.6,1.2],[10.6,12.6,1],[9,15,.6]],be,{h:.58});
  M.s([[6,17,2],[7.6-g,19.4,1.3],[5.6-g,22,1]],r,{rand:1,h:.58});M.p(5-g,23,r[4],4,1);M.p(8-g,23,'#f0e6d0');
  M.v([[3.6,15],[10,15.6],[10,19],[8,18],[6.4,20],[4,18.6]],ho,{rand:1,h:.62});M.ln(4,15,10,15,'#a07a48');
  for(const[a,b,c,d]of[[5.6,12,2.4,11],[6.6,9.4,3.4,7.4],[8.4,7,5.6,4]])M.s([[a+1,b+1,1.5],[c,d,.5]],f,{rand:1,h:.6});
  M.v([[10.6,4],[12.6,4],[12.4,-.6]],f);M.k(11,6.4,2.7,2.5,r,{rand:1,h:.62});M.s([[12.6,7.2,1.5],[15.6,7.8,.9]],r,{h:.62});M.p(16,7,'#120a10');M.ln(13,9,16,9,'#6a1420');M.p(14,9,'#fff8e8');M.p(16,9,'#fff8e8');
  M.v([[8.4,5],[11,4],[8.6,-1]],r,{rand:1,h:.66});if(o.eye==='blink')M.p(12,6,'#120a10',2,1);else{M.p(12,6,'#ffc21e',2,1);M.p(12,5,'#120a10',2,1)}
  M.s([[8,10.4,2],[8.8,14,1.5],[11,16.4,1.3]],r,{rand:1,h:.62});for(const x of[10,11,13])M.p(x,18,'#f0e6d0',1,x===11?2:1);
  M.leeren();HE_KC.set(key,L);return L;
}
{const alt=build;build=function(o,back){return o.mon==='werwolf'?heKarteWerwolf(o):alt(o,back)}}
