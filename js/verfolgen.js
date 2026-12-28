// Sunseal · Ziele verfolgen: Auswahl im Menü, Zielpfeil, gezeichnete Weltkarte
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach menue.js, vor start.js).

/* ---------- Verfolgte Nebenziele ---------- */
// S.ziele = bis zu vier Plätze mit den Namen (k) markierter Nebenziele aus goalTeile(). Der Platz bestimmt die Farbe, ein freier Platz ist null.
// S.zielOhne = 1: Das Hauptziel ist abgewählt. Ohne markiertes Nebenziel gilt es trotzdem.
// Alte Spielstände haben höchstens S.ziel (ein einziges Nebenziel statt des Hauptziels); zielPlaetze() rechnet das um.
const Z_ART=['neben','gruen','lila','rosa'];
function zielPlaetze(){
  if(S.ziel){S.ziele=[S.ziel];S.zielOhne=1}
  delete S.ziel;return S.ziele||(S.ziele=[]);
}
function nebenziele(){
  if(!S||S.rb||S.tt)return[];const P_=zielPlaetze();if(!P_.some(k=>k))return[];
  const side=goalTeile().side;
  return P_.flatMap((k,i)=>{const x=k&&side.find(x=>x.k===k&&x.z);return x?[{...x,art:Z_ART[i]}]:[]});
}
// Alle Ziele, zu denen Pfeile, Hinweiszeile und Karte gerade führen; das Hauptziel steht vorn
function zielTgts(){
  const n=nebenziele(),h=goalTgt();
  return[...(h&&(!n.length||!S.zielOhne)?[{...h,art:'haupt'}]:[]),...n.map(x=>({...x.z,t:x.t,neben:1,art:x.art}))];
}
const zielTgt=()=>zielTgts()[0]||null;
const zielText=g=>g.neben?gT('Nebenziel')+': '+gT(g.t):gT(g.t);
// Geschaffte Nebenziele geben ihren Platz frei. War es das letzte, führt der Pfeil wieder zum Hauptziel.
// S.zielTeil merkt sich den Abschnitt der Geschichte: Verschwindet ein Ziel beim Wechsel, ist es zu Ende gegangen und nicht geschafft.
// Ziele, die nur ruhen (ohne Ort in der Liste), behalten ihren Platz.
function zielPruefen(){
  if(S.rb||S.tt)return;const teil=S.flags.endB||S.flags.lichtWeg?2:S.flags.auW?1:0,wechsel=S.zielTeil!==teil;S.zielTeil=teil;
  const P_=zielPlaetze();if(!P_.some(k=>k))return;
  const da=goalTeile().side.map(x=>x.k),uebrig=P_.some(k=>k&&da.includes(k)),weg=P_.filter(k=>k&&!da.includes(k));if(!weg.length)return;
  S.ziele=P_.map(k=>da.includes(k)?k:null);GPc=null;
  const ohne=S.zielOhne;if(!uebrig)S.zielOhne=0;
  toast(wechsel?'Einige Nebenziele sind mit diesem Abschnitt zu Ende gegangen.':!uebrig&&ohne?'Nebenziel abgeschlossen. Der Pfeil zeigt wieder zum Hauptziel.':'Nebenziel abgeschlossen.');
}
Object.assign(MI,{
 zHaupt:['..kk........','.kykkkkk....','.kykyyykkk..','.kykyyyyyyk.','.kykyyyyyk..','.kykyyyyyyk.','.kykggyyyyk.','.kykkkgggk..','.kyk..kkk...','.kyk........','.kGk........','.kkk........'],
 zNeben:['..kk........','.kskkkkk....','.kskbbbkkk..','.kskbbbbbbk.','.kskbbbbbk..','.kskbbbbbbk.','.kskBBbbbbk.','.kskkkBBBk..','.ksk..kkk...','.ksk........','.kSk........','.kkk........'],
 zLeer:['..SS........','.S..SSSS....','.S.S...SSS..','.S.S......S.','.S.S.....S..','.S.S......S.','.S.S......S.','.S.SSS...S..','.S.S..SSS...','.S.S........','.S.S........','.SSS........'],
 zInfo:['............','...kkkkkk...','..kSSSSSSk..','.kSSSwwSSSk.','.kSSSwwSSSk.','.kSSSSSSSSk.','.kSSSwwSSSk.','.kSSSwwSSSk.','.kSSSwwSSSk.','..kSSSSSSk..','...kkkkkk...','............']});
// Fähnchen in den Farben der weiteren Plätze
Object.assign(MI_F,{1:'#86e07a',2:'#3f9a48',3:'#d0a0ff',4:'#8a50d0',5:'#ff9ab0',6:'#d0486c'});
['gruen','lila','rosa'].forEach((a,i)=>{MI['z_'+a]=MI.zNeben.map(z=>z.replace(/b/g,2*i+1).replace(/B/g,2*i+2))});
const zielFahne=art=>miURL(art==='haupt'?'zHaupt':art==='neben'?'zNeben':'z_'+art);
async function zieleMenu(){
  let st=null,oben=0;
  while(true){
    const{main,side}=goalTeile(),N=nebenziele(),haupt=!N.length||!S.zielOhne,L=[...side.filter(x=>x.z),...side.filter(x=>!x.z)];
    const it=[{l:gT(main),r:haupt?gT('Markiert'):'',ic:miURL(haupt?'zHaupt':'zLeer'),kopf:gT('Hauptziel')}];
    let info1=true;
    L.forEach((x,i)=>{const a=N.find(n=>n.k===x.k),o={l:gT(x.t),r:a?gT('Markiert'):'',ic:!x.z?miURL('zInfo'):a?zielFahne(a.art):miURL('zLeer'),dis:!x.z};
      if(x.z&&!i)o.kopf=gT('Nebenziele')+` (${N.length}/${Z_ART.length})`;if(!x.z&&info1){info1=false;o.kopf=gT('Hinweise')}it.push(o)});
    it.push({l:gT('Fertig'),ic:''});
    if(st==null)st=0;
    const wahl=menu(it,{cls:'center zielm',title:gT('Welche Ziele willst du markieren?'),start:Math.min(st,it.length-1)});
    // Die Liste bleibt beim An- und Abwählen an derselben Stelle stehen
    const d=UI.querySelector('.zielm');if(d){d.scrollTop=oben;d.addEventListener('scroll',()=>{if(d.isConnected)oben=d.scrollTop})}
    const r=await wahl;
    if(r<0||r===it.length-1)return;st=r;
    const P_=zielPlaetze().map(k=>side.some(n=>n.k===k)?k:null);
    if(!r){
      if(!N.length){toast('Ohne Nebenziel bleibt das Hauptziel markiert.');continue}
      S.zielOhne=haupt?1:0;
    }else{
      const k=L[r-1].k,i=P_.indexOf(k);
      if(i>=0)P_[i]=null;
      else{let f=Z_ART.findIndex((_,i)=>!P_[i]);if(f<0)f=P_.findIndex(k=>!N.some(n=>n.k===k));/* ein ruhendes Ziel macht Platz */if(f<0){toast('Mehr als vier Nebenziele gehen nicht. Wähle erst eins ab.');continue}
        P_[f]=k;if(!OPT.guide)toast('Der Pfeil ist in den Einstellungen unter „Zielhilfe“ ausgeschaltet.')}
      if(!P_.some(k=>k))S.zielOhne=0;
    }
    S.ziele=Array.from(P_,k=>k||null);GPc=null;
  }
}

/* ---------- Zielpfeil ---------- */
// Der Pfeil wird für 32 Richtungen Punkt für Punkt gerechnet statt gedreht. So bleibt er in jeder Richtung scharf.
const PF_FARBE={haupt:['#fffbe0','#ffe27a','#f0a92c','#a85c14','#2a1206','255,206,80'],neben:['#ffffff','#a8efff','#3fb0ee','#1c62ac','#071230','110,200,255'],
 gruen:['#ffffff','#c4f7a8','#5cc452','#2a7434','#06200e','130,230,120'],lila:['#ffffff','#e6ccff','#a868ec','#6430a8','#1a0a34','190,130,255'],rosa:['#ffffff','#ffd0da','#f0648a','#a02a50','#30081a','255,130,160']};
const PF_BILD={};
function pfeilBild(a,art){
  const n=((Math.round(a/(Math.PI/16))%32)+32)%32,k=art+n;if(PF_BILD[k])return PF_BILD[k];
  const w=n*Math.PI/16,N=29,m=14,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),F=PF_FARBE[art];
  const ca=Math.cos(w),sa=Math.sin(w),G=[];
  // Form in eigener Richtung (Spitze nach rechts): zwei Flügel mit Kerbe, u längs, v quer
  const teil=(px,py)=>{const u=px*ca+py*sa,v=-px*sa+py*ca,q=Math.abs(v);
    if(u>10.5||q>8.2)return 0;const vorn=(10.5-u)*.5,hinten=-2.5-q*.62;
    if(q>vorn||u<hinten)return 0;return{seite:v<0?0:1,rand:vorn-q<1.5&&u<9,mitte:q<.75}};
  for(let j=0;j<N;j++)for(let i=0;i<N;i++)G.push(teil(i-m,j-m));
  // Licht von oben links: der Flügel, der dorthin zeigt, ist hell
  const hell=(sa*-.5+-ca*-.86)>=0?0:1;
  const an=(i,j)=>i>=0&&j>=0&&i<N&&j<N&&G[j*N+i];
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const t=G[j*N+i];
    if(t){const h=t.seite===hell;x.fillStyle=t.mitte?F[1]:h?(t.rand?F[0]:F[1]):(t.rand?F[3]:F[2]);x.fillRect(i,j,1,1)}
    else if(an(i-1,j)||an(i+1,j)||an(i,j-1)||an(i,j+1)){x.fillStyle=F[4];x.fillRect(i,j,1,1)}}
  return PF_BILD[k]=c;
}
function pfeil(x,y,a,art){
  const F=PF_FARBE[art],b=(Math.sin(now/190)+1)*1.6,ca=Math.cos(a),sa=Math.sin(a);
  g.save();
  const gl=g.createRadialGradient(x,y,2,x,y,17);gl.addColorStop(0,`rgba(${F[5]},${.3+.1*Math.sin(now/190)})`);gl.addColorStop(1,`rgba(${F[5]},0)`);
  g.fillStyle=gl;g.fillRect(x-18,y-18,36,36);
  // drei Funken ziehen hinter dem Pfeil her
  for(let i=0;i<3;i++){const k=(now/700+i/3)%1,d=9+k*11,q=i===1?0:i?2.5:-2.5;g.globalAlpha=(1-k)*.9;g.fillStyle=F[1];const s=k<.45?2:1;
    g.fillRect(Math.round(x-ca*d-sa*q),Math.round(y-sa*d+ca*q),s,s)}
  g.globalAlpha=1;g.drawImage(pfeilBild(a,art),Math.round(x+ca*b)-14,Math.round(y+sa*b)-14);
  g.restore();
}
// Lichtring am Boden um das Ziel (nur die vordere Hälfte, damit die Figur im Ring steht)
function zielRing(x,y,art){
  const F=PF_FARBE[art];g.save();
  for(const v of [0,.5]){const k=(now/1500+v)%1,r=6+k*7;g.globalAlpha=(1-k)*.85;g.fillStyle=F[k<.5?1:2];
    const n=Math.round(r*3.2);for(let i=0;i<=n;i++){const a=i/n*(Math.PI+.7)-.35;g.fillRect(Math.round(x+Math.cos(a)*r),Math.round(y+Math.sin(a)*r*.45),1,1)}}
  g.restore();
}
let GPt=0;
function drawGoal(ox,oy){
  if(!S||S.map==='turm'||!OPT.guide){goalChip([]);if(S&&!busy&&!stack.length&&now-GPt>600){GPt=now;zielPruefen()}return}
  // S.ttF und S.rbF: Fortschritt im Tarek-Kapitel und in Kaels Rückblenden, der steht nicht in S.flags
  const k=S.map+'|'+JSON.stringify([S.flags,S.ttF,S.rbF])+'|'+S.party.length+'|'+(S.ziel||'')+(S.ziele||[]).join()+(S.zielOhne||'');
  // Nebenziele hängen auch an Zählern (besiegte Gegner, Aufträge), deshalb zweimal je Sekunde neu nachsehen
  if(!GPc||GPc.k!==k||(S.ziele||[]).some(k=>k)&&now-GPt>500){GPt=now;if(!busy&&!stack.length)zielPruefen();GPc={k,p:zielTgts().map(goalPoint)}}
  const L=GPc.p;goalChip(L);
  const F_=[];for(const p of L){const f=p.x!=null&&pfeilOrt(p,ox,oy,L.length);if(f)F_.push(f)}
  // Führen mehrere Pfeile an dieselbe Stelle, rücken sie quer zur Richtung auseinander
  const G=[];for(const f of F_){const q=G.find(q=>Math.hypot(q[0].x-f.x,q[0].y-f.y)<15);if(q)q.push(f);else G.push([f])}
  for(const q of G){const n=q.length;if(n<2)continue;
    const a=q[0].a,vx=Math.abs(Math.sin(a)),vy=-Math.cos(a)*(Math.sin(a)<0?-1:1),b=(n-1)*8+13,x0=q[0].x,y0=q[0].y;
    // am Bildrand die ganze Reihe nach innen schieben
    const mx=Math.max(vx*b,13),my=Math.max(Math.abs(vy)*b,13),X=Math.max(mx,Math.min(W-mx,x0)),Y=Math.max(my,Math.min(H-my,y0));
    q.forEach((f,i)=>{const d=(i-(n-1)/2)*16;f.x=X+vx*d;f.y=Y+vy*d})}
  for(const f of F_.slice().reverse()){if(f.ring)zielRing(f.ring[0],f.ring[1],f.art);pfeil(f.x,f.y,f.a,f.art)}
}
// Wo der Pfeil zu einem Ziel steht und wohin er zeigt; null, wenn Kael schon davor steht
function pfeilOrt(p,ox,oy,zeilen){
  const art=p.art,M=MAPS[S.map].rows,mw=M[0].length,mh=M.length,tx=p.x*T+8-ox,ty=p.y*T+8-oy;
  if(tx>-4&&tx<W+4&&ty>-4&&ty<H+4){
    if(Math.hypot(p.x-S.x,p.y-S.y)<=1.5)return null;
    // Ausgang am Kartenrand: Pfeil steht davor und zeigt hinaus. Sonst schwebt er über dem Ziel.
    const r=!p.exit?null:p.x===0?[-1,0]:p.x===mw-1?[1,0]:p.y===0?[0,-1]:p.y===mh-1?[0,1]:null;
    if(r)return{x:tx-r[0]*12,y:ty-r[1]*12,a:Math.atan2(r[1],r[0]),art};
    return{x:tx,y:ty>40?ty-28:ty+24,a:ty>40?Math.PI/2:-Math.PI/2,art,ring:[tx,ty+6]};
  }
  // Ziel außerhalb des Bildes: Pfeil am Bildrand auf der Linie von Kael zum Ziel
  const px=P.px+8-ox,py=P.py+8-oy,a=Math.atan2(ty-py,tx-px),ca=Math.cos(a),sa=Math.sin(a),m=18;
  const kx=ca>1e-3?(W-m-px)/ca:ca<-1e-3?(m-px)/ca:1e9,ky=sa>1e-3?(H-m-py)/sa:sa<-1e-3?(m-py)/sa:1e9,d=Math.max(0,Math.min(kx,ky));
  const u=H-46-(zeilen-1)*10,qx=px+ca*d;let qy=py+sa*d;if(qy>u&&qx<W*.66)qy=u;// unten links stehen die Hinweiszeilen
  return{x:qx,y:qy,a,art};
}

/* ---------- Weltkarte ---------- */
// Lage der Orte: WM in story.js (Punkte auf einem Blatt von 384x288). Das Blatt ist Pixelbild, die Namen sind scharfe Schrift darüber.
const WK_W=384,WK_H=288,WK_Z=3;
const WK_LAND={kloster:'schnee',pass:'berg',stadt:'gras',garten:'wald',wald:'wald',moor:'moor',burg:'gras',feld:'gras',klamm:'fels',wacht:'gras',bucht:'sand',dorf:'feld',kessel:'asche'};
const WK_FARBE={schnee:['#e2e2dc','#d2d3d0'],berg:['#c0b08e','#b2a180'],gras:['#b3bd70','#a7b265'],wald:['#8da85c','#819c52'],moor:['#94985e','#878b54'],fels:['#bd9b6c','#ae8c5f'],sand:['#e0cc8e','#d6c082'],feld:['#c8bf6c','#bbb45f'],asche:['#a3958a','#95877d'],blatt:['#e8d6a8','#e0cc9b'],meer:['#6ba6b0','#629da8']};
const wkZ=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const wkN=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,s=t=>t*t*(3-2*t),a=wkZ(i,j),b=wkZ(i+1,j),c=wkZ(i,j+1),d=wkZ(i+1,j+1);return a+(b-a)*s(u)+(c-a)*s(v)+(a-b-c+d)*s(u)*s(v)};
const wkKueste=y=>354+Math.sin(y/23)*7+wkN(3,y/9)*10-(y>112&&y<156?Math.sin((y-112)/44*Math.PI)*12:0);
let WK_FELD=null;
// Zu welchem Gebiet jeder Punkt gehört (einmal gerechnet)
function wkFeld(){
  if(WK_FELD)return WK_FELD;const K=Object.keys(WK_LAND),F=new Uint8Array(WK_W*WK_H);
  for(let y=0;y<WK_H;y++){const ku=wkKueste(y);for(let x=0;x<WK_W;x++){
    if(x>ku){F[y*WK_W+x]=x<ku+3?254:255;continue}
    const ax=x+(wkN(x/11,y/11)-.5)*26,ay=y+(wkN(x/11+40,y/11)-.5)*26;let b=1e9,n=0;
    K.forEach((k,i)=>{const d=(ax-WM[k][0])**2+(ay-WM[k][1])**2;if(d<b){b=d;n=i}});F[y*WK_W+x]=n}}
  return WK_FELD={K,F};
}
// Wege als sanfte Bögen
function wkWeg([x0,y0],[x1,y1]){
  const L=Math.hypot(x1-x0,y1-y0),q=(wkZ(x0+x1,y0+y1)-.5)*L*.35,mx=(x0+x1)/2-(y1-y0)/L*q,my=(y0+y1)/2+(x1-x0)/L*q,P=[];
  for(let i=0,n=Math.ceil(L);i<=n;i++){const t=i/n,s=1-t;P.push([s*s*x0+2*s*t*mx+t*t*x1,s*s*y0+2*s*t*my+t*t*y1])}
  return P;
}
// Bildchen mit dunklem Umriss: erst Flächen, dann ringsum eine Linie
function wkStempel(w,h,male,rand='#3a2414'){
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');male((a,b,ww,hh,f)=>{x.fillStyle=f;x.fillRect(a,b,ww,hh)},x);
  const D=x.getImageData(0,0,w,h).data,an=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&D[(j*w+i)*4+3]>0,L=[];
  for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(!an(i,j)&&(an(i-1,j)||an(i+1,j)||an(i,j-1)||an(i,j+1)))L.push([i,j]);
  x.fillStyle=rand;for(const[i,j]of L)x.fillRect(i,j,1,1);return c;
}
const wkDach=(R,x,y,w,f,s)=>{const n=Math.ceil(w/2);for(let i=0;i<n;i++){R(x+i,y-i,w-2*i,1,f);if(w-2*i>2)R(x+w-i-Math.ceil((w-2*i)/3),y-i,Math.ceil((w-2*i)/3),1,s)}};
const wkHaus=(R,x,y,w,h,f,s,wand='#f0e0bc',ws='#cbb48a')=>{R(x,y-h,w,h,wand);R(x+w-2,y-h,2,h,ws);wkDach(R,x-1,y-h-1,w+2,f,s);R(x+(w>>1)-1,y-3,2,3,'#5a3820')};
const wkTurm=(R,x,y,w,h,f,s)=>{R(x,y-h,w,h,f);R(x+w-2,y-h,2,h,s);R(x-1,y-h-2,w+2,2,f);for(let i=-1;i<w+1;i+=2)R(x+i,y-h-3,1,1,f);R(x+(w>>1)-1,y-h+3,1,2,'#3a2414')};
const WK_BILD={};
const WK_MALE={
 burg:R=>{R(6,14,22,9,'#d8ccb4');R(22,14,6,9,'#b4a588');wkTurm(R,5,23,5,13,'#e6dcc6','#b8aa8e');wkTurm(R,24,23,5,13,'#e6dcc6','#b8aa8e');wkTurm(R,13,18,8,13,'#f0e8d4','#c4b696');R(15,18,4,5,'#5a3820');R(17,0,1,3,'#5a3820');R(18,0,4,2,'#f0b030')},
 stadt:R=>{wkHaus(R,3,17,7,5,'#c85a3c','#963c28');wkHaus(R,25,17,7,5,'#c85a3c','#963c28');R(13,6,9,13,'#f4ead0');R(19,6,3,13,'#cdbd98');wkDach(R,12,5,11,'#4a78b8','#2f548c');R(17,-1,1,3,'#f0b030');R(16,9,2,3,'#f0b030');R(2,17,31,6,'#d8ccb4');for(let i=2;i<33;i+=3)R(i,16,2,1,'#d8ccb4');R(2,21,31,2,'#b4a588');R(15,18,5,5,'#5a3820')},
 dorf:R=>{wkHaus(R,4,17,8,5,'#d89a48','#a86c2c');wkHaus(R,21,16,8,5,'#d89a48','#a86c2c');wkHaus(R,11,23,10,6,'#c87c3c','#965424');R(25,20,6,1,'#e8cc60');R(24,22,7,1,'#e8cc60')},
 kessel:R=>{R(4,16,6,6,'#8a7c74');R(4,14,2,2,'#8a7c74');R(9,17,1,5,'#64584f');R(20,13,8,9,'#8a7c74');R(20,10,2,3,'#8a7c74');R(25,11,3,2,'#8a7c74');R(26,13,2,9,'#64584f');R(12,18,6,4,'#50453e');R(23,16,2,3,'#2a201c');R(12,17,2,1,'#e8743c');R(16,19,1,1,'#e8743c');R(14,12,1,4,'#4a3c34');R(12,12,2,1,'#4a3c34');R(15,13,2,1,'#4a3c34')},
 kloster:R=>{R(7,13,18,9,'#eee6d6');R(21,13,4,9,'#c4baa6');wkDach(R,6,12,14,'#6a8a9c','#466374');wkTurm(R,20,22,5,16,'#f4eee0','#c4baa6');wkDach(R,19,4,7,'#6a8a9c','#466374');R(10,16,2,3,'#f0b030');R(14,16,2,3,'#f0b030');R(17,18,2,4,'#5a3820')},
 pass:R=>{for(const[a,b,h]of[[1,22,13],[17,22,14]])for(let i=0;i<h;i++){R(a+i*.62|0,b-i,Math.max(1,(h-i)*1.24|0),1,i>h*.6?'#ffffff':'#a4947c');const w=Math.max(1,(h-i)*.62|0);R((a+i*.62|0)+w,b-i,w,1,i>h*.6?'#c8d4dc':'#7a6a58')}R(14,9,5,13,'#5c5c74');R(17,9,2,13,'#40405a');R(13,8,7,2,'#74748c');R(15,3,3,5,'#7af0ff');R(16,2,1,1,'#ffffff')},
 garten:R=>{R(5,20,24,3,'#7a9c48');for(const[a,b,f]of[[7,15,'#e87a8c'],[13,13,'#f4d860'],[19,14,'#c08ae0'],[24,16,'#e87a8c']]){R(a+1,b+3,1,5,'#46702e');R(a,b,3,3,f);R(a+1,b+1,1,1,'#fff8d8')}R(3,18,1,5,'#8a5a2a');R(30,18,1,5,'#8a5a2a');R(3,20,28,1,'#8a5a2a')},
 wald:R=>{for(const[a,b,h]of[[3,20,13],[21,20,14],[11,23,17]]){R(a+4,b,2,3,'#6a4424');for(let k=0;k<3;k++)for(let i=0;i<h/3;i++){const w=Math.min(10,3+k*2+i*1.4|0);R(a+5-(w>>1),b-h+k*(h/3|0)+i|0,w,1,'#4c8444');R(a+5+(w>>2),b-h+k*(h/3|0)+i|0,Math.ceil(w/3),1,'#2f5e34')}}},
 wurzelgrund:R=>{R(14,12,6,11,'#7a5230');R(18,12,2,11,'#543620');R(9,21,5,2,'#7a5230');R(20,21,6,2,'#543620');R(7,4,20,8,'#6cb050');R(10,1,14,3,'#8cc868');R(20,6,7,6,'#468238');R(15,16,3,7,'#2a1a10');R(16,18,1,2,'#c8ff9a')},
 feld:R=>{R(16,9,2,14,'#8a5a2a');R(7,9,10,4,'#c08a4a');R(5,10,2,2,'#c08a4a');R(17,14,11,4,'#a87438');R(28,15,2,2,'#a87438');R(12,22,10,1,'#6a8a3a')},
 wacht:R=>{wkTurm(R,13,23,8,16,'#d4c6a8','#a89878');R(15,17,3,6,'#5a3820');R(15,1,4,3,'#ff8a2a');R(16,-1,2,3,'#ffe07a')},
 moor:R=>{R(4,18,26,4,'#5c8078');R(7,17,18,1,'#5c8078');R(8,19,8,1,'#8cb4a4');for(const a of[6,9,24,27]){R(a,10,1,9,'#6a7434');R(a,8,1,4,'#7a4c26')}R(16,11,2,8,'#5a4632');R(13,11,3,1,'#5a4632');R(18,13,3,1,'#5a4632');R(20,10,1,3,'#5a4632');R(12,14,2,2,'#c8ffb0')},
 klamm:R=>{for(let i=0;i<15;i++){R(3+(i>>2),8+i,11-(i>>1),1,'#ae7c4c');R(20+(i>>1)-2,8+i,12-(i>>1)-(i>>2),1,'#8c5c36')}R(4,8,9,1,'#d8ac74');R(19,8,12,1,'#d8ac74');for(let i=0;i<14;i+=3){R(12-(i>>2),10+i,3,1,'#5a2c3c');R(18,11+i,3,1,'#5a2c3c')}},
 bucht:R=>{R(4,20,27,3,'#4a90a8');R(7,19,6,1,'#c8ecf0');R(20,21,6,1,'#c8ecf0');R(10,16,16,3,'#8a5a2a');R(12,19,12,1,'#5e3a1c');R(17,3,1,13,'#5e3a1c');for(let i=0;i<10;i++)R(18,4+i,i*.8|0,1,'#f8f0dc');for(let i=0;i<8;i++)R(16-(i*.7|0),6+i,i*.7|0,1,'#e0d2b0')},
 dom:R=>{R(9,11,16,12,'#f4ead0');R(21,11,4,12,'#cdbd98');wkDach(R,8,10,18,'#4a78b8','#2f548c');R(16,-1,2,4,'#f0b030');R(15,0,4,1,'#f0b030');R(15,12,4,4,'#f0b030');R(16,13,2,2,'#fff4b0');R(15,18,4,5,'#5a3820')},
 archiv:R=>{R(6,17,22,6,'#8c3c40');R(7,18,20,3,'#f4e8c8');R(8,11,19,6,'#3c6490');R(9,12,17,3,'#f4e8c8');R(10,6,15,5,'#6a8a3a');R(11,7,13,2,'#f4e8c8');R(10,17,2,6,'#f0b030');R(12,11,2,6,'#f0b030')},
 kerker:R=>{R(8,6,18,17,'#8c8478');R(10,4,14,2,'#8c8478');R(12,2,10,2,'#8c8478');R(22,6,4,17,'#6a6258');R(12,9,10,14,'#1e1822');for(const a of[13,16,19])R(a,7,1,16,'#b4b4c0');R(12,13,10,1,'#b4b4c0')},
 mine:R=>{for(let i=0;i<14;i++)R(4+i*.8|0,22-i,26-(i*1.6|0),1,'#a08c70');for(let i=0;i<14;i++)R(17+(i>>3),22-i,13-(i*.8|0),1,'#7c6a54');R(11,13,12,10,'#6a4424');R(13,15,8,8,'#1e1410');R(15,17,1,1,'#7af0ff');R(18,20,1,1,'#7af0ff')},
 grab:R=>{for(let i=0;i<9;i++)R(3+i,22-i,28-2*i,1,i>6?'#a8c060':'#86a04a');R(13,15,8,8,'#847c74');R(15,17,4,6,'#1e1822');R(7,10,4,6,'#a49c90');R(24,11,3,5,'#847c74');R(8,12,2,1,'#5a544c')},
 hoehle:R=>{for(let i=0;i<15;i++)R(4+(i*i>>5),22-i,26-(i*i>>4),1,'#75607c');for(let i=0;i<15;i++)R(20,22-i,10-(i*i>>5),1,'#56445e');R(11,13,12,10,'#150e1c');R(13,11,8,2,'#150e1c');R(13,17,2,4,'#b48aff');R(18,15,2,6,'#7af0ff');R(16,19,1,3,'#e0c8ff')},
 glashalle:R=>{R(8,10,18,13,'#3a2c48');R(22,10,4,13,'#281c36');wkDach(R,7,9,20,'#5a4478','#3e2c58');R(14,13,6,10,'#120a1c');R(10,13,2,5,'#a88af0');R(22,13,2,5,'#a88af0');R(16,3,2,3,'#d8c8ff')},
 fremd:R=>{R(11,10,12,12,'#d8c394');R(10,12,14,8,'#d8c394');R(15,12,4,2,'#8a6a40');R(18,13,2,3,'#8a6a40');R(16,16,2,2,'#8a6a40');R(16,19,2,2,'#8a6a40')}
};
const wkOrt=k=>WK_BILD[k]||(WK_BILD[k]=wkStempel(36,28,(R,x)=>{x.translate(1,3);(WK_MALE[k]||WK_MALE.fremd)(R)},k==='fremd'?'#a88a5c':'#3a2414'));
// Kleine Landschaftszeichen: Bäume, Berge, Schilf, Felsen
const WK_ZEICHEN={
 wald:R=>{R(4,10,2,2,'#6a4424');R(1,5,8,5,'#5c8c48');R(2,3,6,2,'#74a458');R(3,2,4,1,'#74a458');R(6,5,3,5,'#457238')},
 gras:R=>{R(1,9,8,2,'#93a050');R(3,8,4,1,'#93a050')},
 feld:R=>{for(let i=0;i<4;i++)R(1,4+i*2,9,1,i%2?'#a89a48':'#e4cf6c')},
 berg:R=>{for(let i=0;i<9;i++){R(1+(i>>1),11-i,10-i,1,i>5?'#fdfdf8':'#a89a80');R(6,11-i,Math.max(1,5-(i>>1)),1,i>5?'#ccd6dc':'#84745e')}},
 schnee:R=>{for(let i=0;i<10;i++){R(1+(i>>1),11-i,10-i,1,i>2?'#ffffff':'#b4b0a8');R(6,11-i,Math.max(1,5-(i>>1)),1,i>2?'#c4d0da':'#8c8880')}},
 moor:R=>{R(1,9,9,2,'#6c9086');for(const a of[2,5,8]){R(a,4+a%3,1,6,'#6a7434');R(a,3+a%3,1,2,'#7a4c26')}},
 fels:R=>{R(1,7,9,4,'#9a744a');R(3,4,5,3,'#c09464');R(7,5,3,6,'#7a5634')},
 asche:R=>{R(5,3,1,8,'#4e4038');R(2,4,3,1,'#4e4038');R(6,5,3,1,'#4e4038');R(2,2,1,2,'#4e4038');R(8,3,1,2,'#4e4038')},
 sand:R=>{R(2,9,7,1,'#c4ae6c');R(4,7,5,1,'#c4ae6c')}
};
// Das ganze Blatt: Land, Wege und Orte. Was noch keiner gesehen hat, bleibt leeres Pergament.
function wkBlatt(known,near,ziele){
  const{K,F}=wkFeld(),c=document.createElement('canvas');c.width=WK_W;c.height=WK_H;const x=c.getContext('2d'),I=x.createImageData(WK_W,WK_H),D=I.data;
  const rgb={};for(const k in WK_FARBE)rgb[k]=WK_FARBE[k].map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));
  const kn=K.map(k=>known(k)),da=(X,Y)=>{const n=F[Y*WK_W+X];return n>=254||kn[n]};
  for(let y=0;y<WK_H;y++)for(let X=0;X<WK_W;X++){
    const n=F[y*WK_W+X],o=(y*WK_W+X)*4,art=n===255?'meer':n===254?'sand':kn[n]?WK_LAND[K[n]]:'blatt';
    let f=rgb[art][wkN(X/5,y/5)+wkZ(X,y)*.25>.68?1:0],d=(wkN(X/40+9,y/40)-.5)*16;
    // Rand zwischen bekannt und unbekannt ausfransen, Küste und Blattrand dunkler
    if(art!=='blatt'&&n<254&&(!da(Math.min(WK_W-1,X+3),y)||!da(Math.max(0,X-3),y)||!da(X,Math.min(WK_H-1,y+3))||!da(X,Math.max(0,y-3)))&&wkZ(X,y)>.45)f=rgb.blatt[0];
    if(n===255&&F[y*WK_W+Math.max(0,X-3)]!==255)f=[168,206,204];
    const r=Math.min(X,y,WK_W-1-X,WK_H-1-y);if(r<14)d-=(14-r)*2.6;
    D[o]=f[0]+d;D[o+1]=f[1]+d;D[o+2]=f[2]+d*.8;D[o+3]=255}
  x.putImageData(I,0,0);
  const R=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h)};
  // Wellen
  for(let i=0;i<46;i++){const a=348+wkZ(i,1)*34|0,b=14+wkZ(i,2)*262|0;if(F[b*WK_W+Math.max(0,a-6)]===255&&a<374){R(a,b,3,1,'#a4d0d2');R(a+3,b+1,2,1,'#4c8894');R(a-2,b+1,2,1,'#a4d0d2')}}
  // Wege
  const W_=[],zeig=k=>known(k)||near(k)||ziele.has(k);
  for(const[a,b]of wmLinks()){if(!zeig(a)||!zeig(b)||!(known(a)||known(b)))continue;const v=known(a)&&known(b),L=wkWeg(WM[a],WM[b]);W_.push(...L);
    if(v){for(const[p,q]of L)R(Math.round(p)-1,Math.round(q)-1,4,4,'#8a6638');for(const[p,q]of L)R(Math.round(p),Math.round(q),2,2,'#f2dfae')}
    else L.forEach(([p,q],i)=>{if(i%6<3)R(Math.round(p),Math.round(q),2,2,'#a08050')})}
  // Zeichen im Gelände, von hinten nach vorn, mit Abstand zu Orten, Namen und Wegen
  const frei=(a,b)=>!Object.keys(WM).some(k=>zeig(k)&&Math.abs(WM[k][0]-a)<25&&b>WM[k][1]-17&&b<WM[k][1]+29)&&!W_.some(([p,q])=>Math.abs(p-a)<7&&q-b<4&&b-q<12)&&!(a<118&&b>224);
  const Z_=[],dicht={wald:9,berg:11,schnee:12,gras:22,feld:18,moor:14,fels:13,asche:15,sand:20};
  for(let y=16;y<WK_H-6;y+=4)for(let X=12;X<WK_W-10;X+=5){const a=X+(wkZ(X,y)*5|0),b=y+(wkZ(y,X)*4|0),n=F[Math.min(WK_H-1,b)*WK_W+a];
    if(n>=254||!kn[n]||F[b*WK_W+Math.min(WK_W-1,a+7)]>=254)continue;const s=WK_LAND[K[n]];
    if(!frei(a,b)||Z_.some(z=>Math.abs(z[0]-a)<dicht[s]&&Math.abs(z[1]-b)<dicht[s]*.6))continue;Z_.push([a,b,s])}
  for(const[a,b,s]of Z_.sort((p,q)=>p[1]-q[1]))x.drawImage(WK_BILD['_'+s]||(WK_BILD['_'+s]=wkStempel(12,13,WK_ZEICHEN[s],['gras','sand','feld'].includes(s)?'#0000':'#4e3a22')),a-6,b-12);
  // Orte
  for(const k of Object.keys(WM).filter(zeig).sort((a,b)=>WM[a][1]-WM[b][1])){const[a,b]=WM[k];if(known(k)){x.fillStyle='rgba(58,36,20,.28)';x.beginPath();x.ellipse(a,b+9,17,4,0,0,7);x.fill()}x.drawImage(wkOrt(known(k)?k:'fremd'),a-18,b-15)}
  // Windrose auf dem Meer
  {const a=360,b=262;x.fillStyle='#3a2414';for(let i=0;i<8;i++){const w=i*Math.PI/4,r=i%2?7:14;for(const s of[-1,1]){x.fillStyle=s<0?'#f4e4b8':i===6?'#c03a3a':'#7a5228';x.beginPath();x.moveTo(a,b);x.lineTo(a+Math.cos(w)*r,b+Math.sin(w)*r);x.lineTo(a+Math.cos(w+s*.4)*r*.42,b+Math.sin(w+s*.4)*r*.42);x.fill()}}}
  // Rahmen aus zwei Linien mit Eckstücken
  x.lineWidth=2;x.strokeStyle='#6a4524';x.strokeRect(4,4,WK_W-8,WK_H-8);x.lineWidth=1;x.strokeStyle='#a87c40';x.strokeRect(7.5,7.5,WK_W-15,WK_H-15);
  for(const[a,b]of[[5,5],[WK_W-5,5],[5,WK_H-5],[WK_W-5,WK_H-5]]){R(a-4,b-4,8,8,'#6a4524');R(a-3,b-3,6,6,'#e0a83c');R(a-1,b-1,2,2,'#fff0b0')}
  return c;
}
const WK_FAHNE={haupt:['#ffd44a','#d8902c'],neben:['#7cd4ff','#2c78c8'],gruen:['#86e07a','#3f9a48'],lila:['#d0a0ff','#8a50d0'],rosa:['#ff9ab0','#d0486c']};
const wkFahne=(x,a,b,art)=>x.drawImage(WK_BILD['_f'+art]||(WK_BILD['_f'+art]=wkStempel(15,20,R=>{const f=WK_FAHNE[art];R(2,2,2,16,'#7a4c26');R(4,2,9,7,f[0]);R(4,7,9,2,f[1]);R(11,5,2,2,'#0000')})),a-3,b-18);
/* ---------- Gebietskarte (Fenster und Texte: mapView in story.js) ---------- */
// Unerforschtes ist leeres Pergament mit ausgefranstem Rand, darauf kleine gezeichnete Zeichen statt bunter Kästchen
const GK_MALE={
 truhe:R=>{R(2,5,12,8,'#a8682c');R(2,3,12,3,'#c88840');R(2,7,12,1,'#f0b840');R(7,6,2,4,'#ffe48a')},
 feuer:R=>{R(3,11,10,2,'#6a4424');R(4,6,8,5,'#ff7a28');R(6,3,4,4,'#ff7a28');R(6,7,4,4,'#ffe07a');R(7,1,2,2,'#ff7a28')},
 quest:R=>{R(6,1,4,8,'#c890ff');R(6,11,4,3,'#c890ff');R(6,1,1,8,'#ead4ff')}
};
function kartenZeichen(g,mk,B_,H_,Z_,seen,ziele){
  const q=Z_/4;
  for(let j=0;j<H_*4;j++)for(let i=0;i<B_*4;i++){
    const x=i>>2,y=j>>2;let zu=!seen(x,y);
    if(!zu){const u=i&3,v=j&3;zu=(u===0&&x&&!seen(x-1,y)||u===3&&x<B_-1&&!seen(x+1,y)||v===0&&y&&!seen(x,y-1)||v===3&&y<H_-1&&!seen(x,y+1))&&wkZ(i,j)>.5}
    if(zu){g.fillStyle=WK_FARBE.blatt[wkN(i/7,j/7)+wkZ(i,j)*.25>.68?1:0];g.fillRect(i*q,j*q,q,q)}}
  const bild=(art,x,y)=>{if(seen(x,y))g.drawImage(WK_BILD['g'+art]||(WK_BILD['g'+art]=wkStempel(16,16,GK_MALE[art],'#1a1020')),x*Z_,y*Z_)};
  for(const e of MAPS[mk].exits||[])if(seen(e.x,e.y)){// Ausgang: heller Pfeil nach draußen
    const a=e.x===0?Math.PI:e.x===B_-1?0:e.y===0?-Math.PI/2:e.y===H_-1?Math.PI/2:-Math.PI/2;g.save();g.translate((e.x+.5)*Z_,(e.y+.5)*Z_);g.rotate(a);g.fillStyle='#ffffff';g.strokeStyle='#1a1020';g.lineWidth=2;g.beginPath();g.moveTo(6,0);g.lineTo(-4,-6);g.lineTo(-4,6);g.closePath();g.stroke();g.fill();g.restore()}
  for(const e of entsOf(mk)){if(e.chest)bild('truhe',e.x,e.y);else if(e.fire)bild('feuer',e.x,e.y);else if(e.pq)bild('quest',e.x,e.y)}
  for(const e of svcList(mk)){if(!seen(e.x,e.y))continue;const x=(e.x+.5)*Z_-11,y=(e.y+.5)*Z_-22;
    g.fillStyle='#1a1020';g.fillRect(x-1,y-1,24,24);g.fillRect(x+9,y+22,5,6);g.fillStyle=SVC[e.k][1];g.fillRect(x+1,y+1,20,20);g.fillRect(x+10,y+22,3,4);g.fillStyle='#f8f0dc';g.fillRect(x+3,y+3,16,16);g.save();g.translate(x+4,y+4);g.scale(2,2);svcIcon(g,e.k,0,0);g.restore()}
  if(mk===S.map){const x=(S.x+.5)*Z_,y=(S.y+.5)*Z_;g.strokeStyle='#ff4a6a';g.lineWidth=2;g.beginPath();g.ellipse(x,y+7,11,5,0,0,7);g.stroke();fig({...lookOf(S.party[0]),fr:0,eye:'open'},Math.round(x-8),Math.round(y-15),1,{ctx:g})}
  const an={};for(const z of ziele){if(z.x==null)continue;const o=z.x+'|'+z.y,n=an[o]=(an[o]??-1)+1,rechts=(z.x+4)*Z_>B_*Z_;// mehrere Fahnen am selben Ort stehen nebeneinander
    wkFahne(g,Math.min(B_*Z_-14,z.x*Z_+(z.exit?0:8))+(rechts?-11:11)*n,Math.max(20,(z.y+.5)*Z_),z.art)}
  g.lineWidth=4;g.strokeStyle='#6a4524';g.strokeRect(2,2,B_*Z_-4,H_*Z_-4);g.lineWidth=1.5;g.strokeStyle='#e0a83c';g.strokeRect(5,5,B_*Z_-10,H_*Z_-10);
}
async function worldMap(){
  if(S.rb||S.tt)return toast('In einer Erinnerung gibt es keine Karte');
  const vis=new Set([S.map,...(S.vis||[])]),wo=m=>m==='rastplatz'?wo(lgVon().map):({turm:'pass',thron:'stadt',unterstadt:'stadt',kornkeller:'stadt',korn:'stadt',gildenhof:'stadt',taverne:'stadt',lindenanger:'dorf',ustrine:'stadt',uskuno:'stadt',usjule:'stadt',usrosine:'stadt',usdorte:'stadt',nimmerschloss:'nimmertag',nimmerkeller:'nimmertag',heldenhalle:'burg'}[m]||m),L=wmLinks();
  const known=k=>vis.has(k)||k===wo(S.map),near=k=>!known(k)&&L.some(([a,b])=>(a===k&&known(b))||(b===k&&known(a)));
  // Das Hauptziel steht immer auf der Karte; hüpfen dürfen nur die Fahnen der markierten Ziele
  const h=goalTgt(),N=nebenziele(),FA=[...(h?[{o:wo(h.map),art:'haupt',akt:!N.length||!S.zielOhne}]:[]),...N.map(x=>({o:wo(x.z.map),art:x.art,akt:1}))].filter(z=>WM[z.o]),ziele=new Set(FA.map(z=>z.o));
  FA.forEach((z,i)=>{z.n=FA.slice(0,i).filter(q=>q.o===z.o).length});
  const blatt=wkBlatt(known,near,ziele),d=el('weltk nt',`<canvas width="${WK_W*WK_Z}" height="${WK_H*WK_Z}" role="img"></canvas>`),c=d.firstChild,x=c.getContext('2d');
  c.setAttribute('aria-label',tr('Weltkarte'));
  const fest=document.createElement('canvas');fest.width=c.width;fest.height=c.height;const f=fest.getContext('2d');f.imageSmoothingEnabled=false;f.drawImage(blatt,0,0,c.width,c.height);f.scale(WK_Z,WK_Z);
  const schrift=(t,a,b,px,col,al='center')=>{f.font=`800 ${px}px Nunito,system-ui,sans-serif`;f.textAlign=al;f.lineJoin='round';f.lineWidth=3.2;f.strokeStyle='#f6e9c6';f.strokeText(t,a,b);f.fillStyle=col;f.fillText(t,a,b)};
  for(const k in WM){const v=known(k);if(!v&&!near(k)&&!ziele.has(k))continue;schrift(v?tr(WMN[k]||MAPS[k].name):'???',WM[k][0],WM[k][1]+21,v?10.5:9,v?'#2e1a0c':'#8a6a40')}
  // Schild unten links: Titel und Zeichenerklärung
  const zl=[['ich',tr('Du bist hier')],['h',tr('Hauptziel')]];if(N.length)zl.push(['n',tr(N.length>1?'Nebenziele':'Nebenziel')]);const sy=WK_H-20-zl.length*13-13;
  f.fillStyle='#6a4524';f.fillRect(12,sy-1,100,zl.length*13+22);f.fillStyle='#f4e6c0';f.fillRect(13,sy,98,zl.length*13+20);f.strokeStyle='#c89a4c';f.lineWidth=.8;f.strokeRect(15,sy+2,94,zl.length*13+16);
  f.font='bold 12px "Pixelify Sans",monospace';f.textAlign='center';f.fillStyle='#6a3a14';f.fillText(tr('Weltkarte'),62,sy+13);
  zl.forEach(([a,t],i)=>{const y=sy+27+i*13;if(a==='ich'){f.fillStyle='#7a1020';f.beginPath();f.arc(24,y-3.5,4.2,0,7);f.fill();f.fillStyle='#ff4a6a';f.beginPath();f.arc(24,y-3.5,3,0,7);f.fill()}else{f.save();f.translate(20,y+2);f.scale(.62,.62);wkFahne(f,0,0,a==='n'?N[0].art:'haupt');if(a==='n')N.slice(1).forEach((z,i)=>wkFahne(f,107+i*13,0,z.art));f.restore()}
    f.font='700 9.5px Nunito,system-ui,sans-serif';f.textAlign='left';f.fillStyle='#2e1a0c';f.fillText(t,33,y)});
  const held=WM[wo(S.map)],lk=lookOf(S.party[0]);
  const bild=()=>{
    if(!c.isConnected)return;const t=performance.now();x.setTransform(1,0,0,1,0,0);x.imageSmoothingEnabled=false;x.drawImage(fest,0,0);x.setTransform(WK_Z,0,0,WK_Z,0,0);
    for(const z of FA){const b=z.akt?Math.abs(Math.sin(t/260+z.n*.6))*4:0;wkFahne(x,WM[z.o][0]+11+z.n*7,WM[z.o][1]+4-b,z.art)}
    if(held){const k=(t/1300)%1;x.strokeStyle=`rgba(224,36,72,${1-k})`;x.lineWidth=1.6;x.beginPath();x.ellipse(held[0]-17,held[1]+10,5+k*9,(5+k*9)*.45,0,0,7);x.stroke();
      fig({...lk,fr:0,eye:'open'},held[0]-25,held[1]-13,1,{ctx:x});
      const b=Math.sin(t/200)*1.5;x.fillStyle='#7a1020';x.beginPath();x.moveTo(held[0]-22.5,held[1]-23+b);x.lineTo(held[0]-11.5,held[1]-23+b);x.lineTo(held[0]-17,held[1]-15+b);x.fill();x.fillStyle='#ff4a6a';x.beginPath();x.moveTo(held[0]-20.5,held[1]-22+b);x.lineTo(held[0]-13.5,held[1]-22+b);x.lineTo(held[0]-17,held[1]-17+b);x.fill()}
    requestAnimationFrame(bild)};
  bild();
  await new Promise(res=>{const hd={on(a){if(a==='ok'||a==='cancel'||a==='map'){stack.splice(stack.indexOf(hd),1);d.remove();sfx('back');res()}}};d.addEventListener('click',()=>hd.on('ok'));stack.push(hd)});
}

Object.assign(I18N_D,{
 'Welche Ziele willst du markieren?':'Which goals do you want to mark?','Markiert':'Marked','Hinweise':'Notes','Ziel':'Goal','Nebenziel':'Side Goal','Du bist hier':'You are here',
 'Nebenziel abgeschlossen. Der Pfeil zeigt wieder zum Hauptziel.':'Side goal done. The arrow points to the main goal again.',
 'Dazu 1 Nebenziel':'Plus 1 side goal','Dazu 2 Nebenziele':'Plus 2 side goals','Dazu 3 Nebenziele':'Plus 3 side goals','Dazu 4 Nebenziele':'Plus 4 side goals','Nebenziel abgeschlossen.':'Side goal done.','Ohne Nebenziel bleibt das Hauptziel markiert.':'Without a side goal, the main goal stays marked.',
 'Mehr als vier Nebenziele gehen nicht. Wähle erst eins ab.':'You can mark up to four side goals. Unmark one first.',
 'Der Pfeil ist in den Einstellungen unter „Zielhilfe“ ausgeschaltet.':'The arrow is turned off in the settings under "Objective guide".'});
for(const q of QUESTS){const e=I18N_D[q.t]||q.t;
  I18N_D[`Auftrag „${q.t}“ erledigt: Hol dir am Anschlagbrett in Aurenhall die Belohnung.`]=`Job "${e}" done: collect your reward at the Aurenhall notice board.`;
  for(let i=0;i<q.n;i++)I18N_D[`Auftrag „${q.t}“: ${i}/${q.n}`]=`Job "${e}": ${i}/${q.n}`}
