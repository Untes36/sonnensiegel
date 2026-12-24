// Sunseal · Landschaft: weiche Übergänge zwischen Gras, Weg, Sand, Schnee und Wasser, dazu Bäume und Felsen
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach hauptziel.js, vor gebaeude.js).
// Jede Karte wird einmal als ganzes Bild gemalt und dann nur noch verschoben. An den Kacheln selbst
// (Laufen, Truhen, Ausgänge) ändert sich nichts. Häuser: js/gebaeude.js, Finalhöhle: js/finalhoehle.js.

/* ---------- Farben und Zufall ---------- */
// Farben als Zahl für ImageData (Reihenfolge A B G R)
const lsC=h=>{const n=parseInt(h.slice(1),16);return(255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0};
const lsHell=(c,k)=>{const f=s=>Math.min(255,(c>>>s&255)*k)|0;return(255<<24|f(16)<<16|f(8)<<8|f(0))>>>0};
const lsRnd=(x,y,s)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,2147483629)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
// weiches Rauschen, z = Größe der Flecken in Pixeln
function lsRausch(x,y,z,s){
  const a=Math.floor(x/z),b=Math.floor(y/z);let u=x/z-a,v=y/z-b;u=u*u*(3-2*u);v=v*v*(3-2*v);
  return(lsRnd(a,b,s)*(1-u)+lsRnd(a+1,b,s)*u)*(1-v)+(lsRnd(a,b+1,s)*(1-u)+lsRnd(a+1,b+1,s)*u)*v}

/* ---------- Bodenarten ---------- */
// Nummern: 0 = feste Kachel ohne Übergang. h = Höhe beim Übergang (höher ragt über niedriger).
const LS_ART=[null];
const LS_NR={};
function lsArt(k,h,farbe,o={}){LS_NR[k]=LS_ART.length;LS_ART.push({k,h,farbe,...o})}
const lsTon=(farben,z,s)=>{const F=farben.map(lsC);return(x,y)=>{const n=lsRausch(x,y,z,s)*.75+lsRausch(x,y,z/4,s+1)*.25+(lsRnd(x,y,s)-.5)*.1;return F[n<.4?0:n<.62?1:2]}};
const lsMuster=ch=>{const D=[];return(x,y)=>{const v=((x>>4)*7+(y>>4)*13)%3;const d=D[v]||(D[v]=new Uint32Array(tileImg(ch,v).getContext('2d').getImageData(0,0,16,16).data.buffer));return d[(y&15)*16+(x&15)]}};
{
  const g=lsTon(['#437d35','#4c8a3c','#549544'],26,3),gd=lsC('#3a6e2e'),gh=lsC('#63a84e');
  lsArt('gras',5,(x,y)=>{const r=lsRnd(x,y,5);return r<.035?gd:r>.972?gh:g(x,y)});
  const w=lsTon(['#ae8655','#b9925f','#c29b68'],14,11),wd=lsC('#98744a'),wh=lsC('#d4b07e');
  lsArt('weg',1,(x,y)=>{const r=lsRnd(x,y,12);return r<.045?wd:r>.965?wh:w(x,y)});
  // Pflaster: Steine mit eigenem Farbton, in den Fugen etwas Moos
  const p=['#a8a394','#b0ab9c','#b7b2a4','#a39d8f'].map(lsC),pf=lsC('#928d80'),pm=lsC('#868a72'),pl=lsC('#c4c0b2');
  lsArt('stein',2,(x,y)=>{const j=Math.floor(y/5),xx=x+(j&1)*5,i=Math.floor(xx/10),fy=y-j*5,fx=xx-i*10;
    if(fy===4||fx===9)return lsRausch(x,y,30,21)>.66?pm:pf;if(fy===0&&fx<7&&lsRnd(i,j,24)>.6)return pl;return p[lsRnd(i,j,22)*4|0]},{ruhig:1});
  const s=lsTon(['#d6ba80','#e0c890','#e8d29e'],20,31),sd=lsC('#c8a870'),sh=lsC('#f4e4ba');
  lsArt('sand',2,(x,y)=>{const r=lsRnd(x,y,32);if(r<.03)return sd;if(r>.975)return sh;return Math.sin(y*.75+lsRausch(x,y,18,33)*9)>.93?sd:s(x,y)});
  const n=lsTon(['#d8e2ee','#e6edf6','#f2f6fb'],24,41),nd=lsC('#c4d0e0');
  lsArt('schnee',5,(x,y)=>lsRnd(x,y,42)<.02?nd:n(x,y));
  const t=lsTon(['#b4bfce','#c4ceda','#d0d8e2'],10,51),td=lsC('#9aa6b8');
  lsArt('schneeweg',1,(x,y)=>lsRnd(x,y,52)<.06?td:t(x,y));
  const m=lsTon(['#3c3c28','#46462f','#525238'],18,61),mg=lsC('#6a7a4a'),md=lsC('#2e3a22');
  lsArt('schlamm',2,(x,y)=>{const r=lsRnd(x>>1,y,62);return r<.03?mg:r>.97?md:m(x,y)});
  const a=lsTon(['#5e564e','#6a625a','#766d63'],18,71),ad=lsC('#463e38'),ag=lsC('#a85a30');
  lsArt('asche',2,(x,y)=>{const r=lsRnd(x,y,72);return r<.05?ad:r>.9985?ag:a(x,y)});
  const b=lsTon(['#4e423b','#5a4c44','#66574e'],12,81),bd=lsC('#2e2622');
  lsArt('brand',1,(x,y)=>lsRnd(x,y,82)<.08?bd:b(x,y));
  lsArt('korn',3,lsMuster('1'),{ruhig:1});
  const c=lsTon(['#4c4557','#575062','#635b6f'],20,91),cd=lsC('#3e384a'),ch=lsC('#776e84');
  lsArt('hoehlenboden',1,(x,y)=>{const r=lsRnd(x,y,92);return r<.03?cd:r>.98?ch:c(x,y)});
  lsArt('erde',3,lsMuster('ö'));lsArt('moos',4,lsMuster('ü'));
  // Wasser: die Farbe kommt von der bewegten Schicht darunter
  lsArt('wasser',0,null,{nass:1});
  // Höhen: oben eine Fläche, vorn eine Wand
  const top=(farben,z,s,dk,hl)=>{const q=lsTon(farben,z,s),D=lsC(dk),H=lsC(hl);return(x,y)=>{const r=lsRnd(x,y,s+5);return r<.025?D:r>.98?H:q(x,y)}};
  const wand=(farben,s,z=5)=>{const F=farben.map(lsC);return(x,y,t,h)=>{// t = Abstand zur Oberkante
    const n=lsRausch(x,y*1.7,z,s)*.7+lsRausch(x*.5,y*3,z,s+3)*.3;let c=F[n<.36?0:n<.62?1:2];if(n>.355&&n<.375)c=F[3];return lsHell(c,1.12-.42*t/h)}};
  lsArt('dornfels',9,top(['#254c26','#2a5429','#305d2e'],22,101,'#183618','#5c8a44'),{hoch:12,wand:wand(['#5c4c3e','#6e5d4c','#806d5a','#3c3026'],111),lippe:'#6aa050'});
  lsArt('schneefels',9,top(['#ccd7e4','#d6e0ec','#e2eaf3'],24,121,'#9aa8bc','#ffffff'),{hoch:13,wand:wand(['#565c6c','#687082','#7c8496','#3c4150'],131),lippe:'#ffffff'});
  lsArt('fels',9,top(['#1c1823','#231e2b','#2b2534'],14,141,'#15121b','#3a3346'),{hoch:12,wand:wand(['#3a3346','#463e53','#544b62','#262030'],151),lippe:'#6b6080'});
  const zi=['#676579','#6e6c80','#777589','#615f72'].map(lsC),zf=lsC('#4c4a5a');
  lsArt('mauer',9,(x,y)=>{const j=Math.floor(y/8),xx=x+(j&1)*8,i=Math.floor(xx/16);return y-j*8===7||xx-i*16===15?lsC('#7c7a90'):lsHell(lsC('#8f8da3'),.95+.1*lsRnd(i,j,161))},
    {hoch:11,ruhig:1,wand:(x,y,t,h)=>{const j=Math.floor(t/4),xx=x+(j&1)*5,i=Math.floor(xx/10);return t%4===3||xx-i*10===9?zf:lsHell(zi[lsRnd(i,j+(y>>4)*3,162)*4|0],1.08-.25*t/h)},lippe:'#b4b2c6'});
  // Innenwände der Kathedrale: heller Stein mit goldener Kante
  const ki=['#d8ceb4','#e2d9c2','#ece5d2','#cfc5ab'].map(lsC),kf=lsC('#b3a888'),kg=lsC('#e0a92c');
  lsArt('domwand',9,(x,y)=>{const j=Math.floor(y/8),xx=x+(j&1)*8,i=Math.floor(xx/16);return y-j*8===7||xx-i*16===15?lsC('#c9bfa4'):lsHell(lsC('#e4dcc6'),.97+.06*lsRnd(i,j,163))},
    {hoch:11,ruhig:1,wand:(x,y,t,h)=>{if(t>=h-2)return kg;const j=Math.floor(t/4),xx=x+(j&1)*5,i=Math.floor(xx/10);return t%4===3||xx-i*10===9?kf:lsHell(ki[lsRnd(i,j+(y>>4)*3,164)*4|0],1.04-.25*t/h)},lippe:'#fff6dc'});
}
// Welche Kachel steht auf welchem Boden? '' = der Boden kommt von der Umgebung (Baum, Haus, Fels, Marktstand)
const LS_BODEN={'.':'gras',F:'gras',',':'weg',f:'stein',s:'sand',n:'schnee',Y:'schnee',v:'schneeweg',q:'schlamm',Z:'schlamm',a:'asche',u:'asche',B:'asche',g:'asche',U:'asche',x:'brand','1':'korn',c:'hoehlenboden',ö:'erde',ü:'moos',
  '~':'wasser',w:'wasser',p:'wasser',b:'wasser',ë:'wasser',J:'dornfels',G:'schneefels',W:'fels','#':'mauer',T:'',R:'',H:'',D:'',r:'',N:'',M:'',P:'',C:'',E:''};
const LS_FLUR=new Set(['gras','stein','sand','schnee','schlamm','asche','hoehlenboden','erde'].map(k=>LS_NR[k]));

// Besonderheiten einzelner Karten: eigene Bodenarten, Zusätze im festen Bild und bewegte Zusätze darüber
const LS_KARTE={dom:{C:'domwand'}};// {Kachel: Bodenart, nass: [[x, y], …]}
const LS_NACH={};// (Leinwand, Bild, Rechteck-Funktion), einmal beim Malen
const LS_LEBEN={};// (ox, oy), in jedem Bild

/* ---------- Bewegtes Wasser ---------- */
const LS_WASSER={teich:['#2c5fb0','#2857a4','#3a70c4','#7fb0f0'],see:['#1e4a8a','#1b4480','#2c60a6','#86b2ea'],moor:['#24453f','#1f3c38','#30574c','#7f9e78'],glut:['#0f4a52','#0c3f48','#1a6a6c','#8af0e0'],quell:['#16506e','#124460','#23769a','#9af0ff']};
const lsWellen={};
function lsWelle(art){ // vier Bilder von 32 × 32 Pixeln, nahtlos
  if(lsWellen[art])return lsWellen[art];const[a,b,c,d]=LS_WASSER[art];
  return lsWellen[art]=[0,1,2,3].map(f=>{const k=document.createElement('canvas');k.width=k.height=32;const t=k.getContext('2d');
    t.fillStyle=a;t.fillRect(0,0,32,32);const R=(x,y,w,q)=>{t.fillStyle=q;for(const o of[0,-32])t.fillRect((x&31)+o,y&31,w,1)};
    for(let y=0;y<32;y++)for(let x=0;x<32;x+=2)if(Math.sin((x+y*2)*Math.PI/16+f*Math.PI/2)+Math.sin((y-x)*Math.PI/8)>1.1)R(x,y,2,b);
    for(let i=0;i<11;i++){const x=lsRnd(i,1,7)*32+Math.round(Math.sin((f+i)*Math.PI/2)*2)|0,y=i*3+(lsRnd(i,2,7)*2|0),w=3+(lsRnd(i,3,7)*5|0);R(x,y,w,c);if((i+f)%4===0)R(x+1,y,Math.max(1,w-3),d)}
    return k})}

/* ---------- Eine Karte malen ---------- */
const lsObj={};
// Alte Kachel ohne ihren Untergrund, für Dinge wie Netze, Marktstände oder Gräber
function lsFrei(ch,v){const k=ch+v;if(lsObj[k])return lsObj[k];
  const weg={N:['#e0c890'],M:['#9f9a8c'],Z:['#4a4a32','#3a3a26'],b:['#1e4a8a'],p:['#1e4a8a'],u:['#6a625a'],B:['#6a625a','#5a524a','#7a726a'],g:['#6a625a','#5a524a','#7a726a'],U:['#6a625a','#5a524a']}[ch].map(lsC);
  const c=document.createElement('canvas');c.width=c.height=16;const t=c.getContext('2d');t.drawImage(tileImg(ch,v),0,0);
  const d=t.getImageData(0,0,16,16),p=new Uint32Array(d.data.buffer);for(let i=0;i<256;i++)if(weg.includes(p[i]))p[i]=0;t.putImageData(d,0,0);return lsObj[k]=c}
const lsSpeicher=new Map();
// Welches Wasser hat die Karte?
const lsWasserArt=k=>/moor|grab|unterstadt/.test(k)?'moor':k==='wurzelgrund'?'glut':k==='hoehle'?'quell':/bucht/.test(k)?'see':'teich';
function landBild(key){
  const rows=MAPS[key].rows,alt=lsSpeicher.get(key);if(alt&&alt.rows===rows)return alt;
  const L=lsMalen(key,rows);lsSpeicher.delete(key);lsSpeicher.set(key,L);
  if(lsSpeicher.size>5)lsSpeicher.delete(lsSpeicher.keys().next().value);// Handyspeicher schonen
  return L}
function lsMalen(key,rows,rand){
  const mh=rows.length,mw=rows[0].length,w=mw*16,h=mh*16,A=LS_NR,WA=A.wasser;
  const at=(x,y)=>(rows[Math.max(0,Math.min(mh-1,y))]||'')[Math.max(0,Math.min(mw-1,x))]||'#';
  const stadt=rows.join('').split('f').length>40;
  /* 1. Boden je Feld */
  const eigen=LS_KARTE[key]||{};
  const B=new Uint8Array(mw*mh),offen=[],flur=[];
  const brunnen=(x,y)=>at(x,y)==='~'&&![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>at(x+a,y+b)==='~');
  for(let y=0;y<mh;y++)for(let x=0;x<mw;x++){const ch=at(x,y),k=eigen[ch]||LS_BODEN[ch],i=y*mw+x;
    if(k===undefined)continue;
    if(k===''||(brunnen(x,y)&&at(x-1,y)===','))offen.push([x,y]);else{B[i]=A[k];if(LS_FLUR.has(B[i]))flur.push([x,y])}}
  for(const[x,y]of offen){let bd=1e9,bk=A.gras;
    if(at(x,y)==='~'){B[y*mw+x]=A.weg;continue}
    for(const[a,b]of flur){const d=(a-x)**2+(b-y)**2*1.3;if(d<bd){bd=d;bk=B[b*mw+a]}}B[y*mw+x]=bk}
  for(const[x,y]of eigen.nass||[])B[y*mw+x]=WA;
  const art=(x,y)=>B[Math.max(0,Math.min(mh-1,y))*mw+Math.max(0,Math.min(mw-1,x))];
  /* 2. Zu welchem Boden gehört jedes Pixel? Zwischen vier Feldmitten wird gemischt, Rauschen franst den Rand aus. */
  const Z=new Uint8Array(w*h),N=new Uint8Array(w*h);// N = Nähe zum Wasser (0–200)
  const an=new Float32Array(4);
  for(let by=0;by<=mh;by++)for(let bx=0;bx<=mw;bx++){
    const e=[art(bx-1,by-1),art(bx,by-1),art(bx-1,by),art(bx,by)];
    const x0=Math.max(0,bx*16-8),x1=Math.min(w,bx*16+8),y0=Math.max(0,by*16-8),y1=Math.min(h,by*16+8);
    const eins=e[0]===e[1]&&e[1]===e[2]&&e[2]===e[3],fest=e.includes(0),nass=e.includes(WA);
    const ruhig=e.some(q=>q&&LS_ART[q].ruhig),stark=ruhig||stadt&&nass?.05:.95,mau=e.includes(A.mauer),beet=ruhig&&e.includes(A.gras)&&e.includes(A.stein);
    for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=y*w+x;
      if(eins){Z[i]=e[0];if(nass)N[i]=200;continue}
      const u=(x+.5-bx*16+8)/16,v=(y+.5-by*16+8)/16,g4=[(1-u)*(1-v),u*(1-v),(1-u)*v,u*v];
      const own=(v>=.5?2:0)+(u>=.5?1:0);
      if(e[own]===0||e[own]===A.mauer){Z[i]=e[own];continue}
      an.fill(0);let best=e[own],bw=-1;const n=(lsRausch(x,y,6,201)-.5)*stark+(lsRnd(x,y,202)-.5)*stark*.3;
      for(let k=0;k<4;k++){const eig=q=>q===0||mau&&q===A.mauer?e[own]:q,m=eig(e[k]);let s=0,erst=true;for(let j=0;j<4;j++){if(eig(e[j])===m){if(j<k)erst=false;s+=g4[j]}}if(!erst)continue;
        if(m===WA){N[i]=Math.round(s*200)}
        const q=s+n*(LS_ART[m].nass?0:LS_ART[m].h===1?-.35:LS_ART[m].h===2?.3:.5)+(LS_ART[m].nass?-.06:LS_ART[m].hoch?.02:0)+(beet&&m===A.gras?.13:0)+m*1e-4;if(q>bw){bw=q;best=m}}
      Z[i]=best}}
  /* 3. Farben */
  const c=document.createElement('canvas');c.width=w;c.height=h;const t=c.getContext('2d'),D=t.createImageData(w,h),P=new Uint32Array(D.data.buffer);
  const nassFelder=new Set(),schaum=document.createElement('canvas');let schaumDa=false;schaum.width=w;schaum.height=h;const st=schaum.getContext('2d'),SD=st.createImageData(w,h),SP=new Uint32Array(SD.data.buffer);
  // Abstand zur Unterkante für die Felswände
  const U=new Uint8Array(w);const see=lsWasserArt(key)==='see',moor=lsWasserArt(key)==='moor';
  const weit=new Uint8Array(mw*mh);// Tiefe des Wassers in Feldern
  for(let r=1;r<5;r++)for(let y=0;y<mh;y++)for(let x=0;x<mw;x++)if(B[y*mw+x]===WA&&weit[y*mw+x]===r-1){let g=1;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X>=0&&Y>=0&&X<mw&&Y<mh&&(B[Y*mw+X]!==WA||weit[Y*mw+X]<r-1))g=0}if(g)weit[y*mw+x]=r}
  const tief=(x,y)=>{const X=x/16-.5,Y=y/16-.5,a=Math.floor(X),b=Math.floor(Y),u=X-a,v=Y-b,q=(i,j)=>weit[Math.max(0,Math.min(mh-1,j))*mw+Math.max(0,Math.min(mw-1,i))];return(q(a,b)*(1-u)+q(a+1,b)*u)*(1-v)+(q(a,b+1)*(1-u)+q(a+1,b+1)*u)*v};
  for(let y=h-1;y>=0;y--)for(let x=0;x<w;x++){const i=y*w+x,m=Z[i];
    if(!m){U[x]=0;continue}
    const a=LS_ART[m];
    if(a.hoch){
      const un=y<h-1?Z[i+w]:m;U[x]=un===m||un===0||y===h-1?Math.min(250,U[x]+(y===h-1?100:1)):1;
      const d=U[x],ob=y>0?Z[i-w]:m,li=x>0?Z[i-1]:m,re=x<w-1?Z[i+1]:m,K=a.hoch;
      if(d<=K)P[i]=d===1?lsHell(a.wand(x,y,K-1,K),.6):li!==m&&li?lsHell(a.wand(x,y,K-d,K),1.15):re!==m&&re?lsHell(a.wand(x,y,K-d,K),.65):a.wand(x,y,K-d,K);
      else if(d===K+1)P[i]=lsC(a.lippe);
      else{P[i]=a.farbe(x,y);if(d===K+2)P[i]=lsHell(P[i],1.18);if(ob!==m&&ob||li!==m&&li||re!==m&&re)P[i]=lsHell(P[i],.62)}
      continue}
    U[x]=0;
    if(a.nass){
      nassFelder.add((y>>4)*mw+(x>>4));let ufer=0;for(let k=1;k<=4&&y-k>=0;k++){const o=Z[i-k*w];if(o&&o!==WA&&!LS_ART[o].hoch){ufer=k;break}}
      const n=N[i];
      if(ufer&&ufer<=3&&!see){P[i]=stadt?lsC(ufer<3?'#7e7a88':'#5c586a'):ufer===1?lsC('#6b5034'):ufer===2?lsC('#523c28'):0x66000000|0x20180c;continue}
      const s=tief(x,y);let c0=0;
      if(n<130)c0=(moor?0x30:0x46)<<24|(moor?0x7c9c84:see?0xe8d8a0:0xe8c890);else if(n<158)c0=(moor?0x18:0x24)<<24|(moor?0x7c9c84:see?0xe8d8a0:0xe8c890);else if(s>.4)c0=(Math.min(110,s*34)|0)<<24|0x30140a;
      P[i]=c0>>>0;
      // Schaum: zwei Linien, die abwechselnd aufleuchten
      const sn=n+(lsRausch(x,y,9,211)-.5)*26;
      if((sn>112&&sn<120&&!moor)||(see&&sn>138&&sn<145&&lsRnd(x>>2,y,212)>.3)){SP[i]=see?0xd8fff8f0:0xa0fff0dc;schaumDa=true}
      continue}
    let f=a.farbe(x,y);
    const o1=y>0?Z[i-w]:m,o2=y>1?Z[i-2*w]:m,o3=y>2?Z[i-3*w]:m,un=y<h-1?Z[i+w]:m,li=x>0?Z[i-1]:m,re=x<w-1?Z[i+1]:m;
    const H=q=>q?LS_ART[q].h:-1,hi=q=>q&&LS_ART[q].hoch;
    // Schatten unter Felsen und unter der Graskante
    if(hi(o1)||hi(o2)||hi(o3))f=lsHell(f,.62);else if(hi(y>4?Z[i-5*w]:m)||hi(li))f=lsHell(f,.78);
    else if(o1!==m&&H(o1)>a.h&&H(o1)<9)f=lsHell(f,.74);else if(o2!==m&&H(o2)>a.h&&H(o2)<9)f=lsHell(f,.88);
    // Kante der höheren Bodenart
    if(un!==m&&un&&H(un)<a.h&&un!==WA)f=lsHell(f,.72);else if((li!==m&&li&&H(li)<a.h||re!==m&&re&&H(re)<a.h)&&lsRnd(x,y,221)>.35)f=lsHell(f,.84);
    else if(o1!==m&&o1&&H(o1)<a.h&&o1!==WA)f=lsHell(f,1.14);
    // Ufer: nasser Rand, in der Stadt ein gemauertes Becken
    const n=N[i];
    if(n>20){
      if(stadt){if(n>44)f=lsC(n>92?'#8a8698':n>84?'#f0ece0':lsRnd(((x+(y>>2&1)*4)/8|0),y>>2,231)>.5?'#dcd6c8':'#d0cabc');else if(n>34)f=lsC('#7e7a70')}
      else if(see){if(n>38)f=lsHell(f,n>70?.8:.9)}
      else if(n>74)f=lsHell(f,m===A.gras?.7:.76);else if(n>60)f=lsHell(f,.88)}
    P[i]=f}
  // Beete auf dem Pflaster bekommen eine Steinkante
  if(stadt)for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(Z[i]!==A.stein||N[i]>20)continue;
    let g=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(Z[i+a+b*w]===A.gras)g=1;if(g)P[i]=lsC((x+y)%7===0?'#8a8576':'#dcd6c8');else if(Z[i-w]===A.stein&&y>2&&Z[i-2*w]===A.gras)P[i]=lsC('#857f72')}
  t.putImageData(D,0,0);st.putImageData(SD,0,0);
  /* 4. Feste Kacheln und Kleinkram */
  const R=(x,y,a,b,q)=>{t.fillStyle=q;t.fillRect(x,y,a,b)};
  const nur=(x,y,a,b,m)=>{for(let j=y;j<y+b;j++)for(let i=x;i<x+a;i++)if(i<0||j<0||i>=w||j>=h||Z[j*w+i]!==m)return false;return true};
  for(let y=0;y<mh;y++)for(let x=0;x<mw;x++){const ch=at(x,y),X=x*16,Y=y*16,v=(x*7+y*13)%3,rr=k=>lsRnd(x*7+k,y*5+k*3,241);
    if(!B[y*mw+x]){t.drawImage(tileImg(ch,v),X,Y);continue}
    if(ch==='N')lsNetz(R,X,Y);else if('MZuBgU'.includes(ch))t.drawImage(lsFrei(ch,v),X,Y);
    else if(ch==='r')lsStein(R,X,Y,rr(1),B[y*mw+x]===A.schnee);
    else if(ch==='S'){t.drawImage(tileImg(ch,v),X,Y)}
    if(ch==='F')lsBlumen(R,X,Y,rr,nur,A.gras);
    // Grasbüschel, Kiesel, Schilf
    const nah=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>art(x+a,y+b)===WA);
    if('.,q'.includes(ch))for(let k=0;k<3;k++){const a=X+1+(rr(k+2)*11|0),b=Y+2+(rr(k+6)*10|0),z=rr(k+10);
      if(ch==='.'&&z<.5&&nur(a-1,b-1,6,5,A.gras)){R(a,b+1,1,2,'#3a6e2e');R(a+1,b,1,3,'#6ab352');R(a+2,b+1,1,2,'#5a9e46');if(z<.2){R(a+3,b,1,3,'#74bc5a');R(a+4,b+2,1,1,'#3a6e2e')}}
      else if(ch==='.'&&z>.93&&nur(a,b,3,3,A.gras)){R(a,b,2,1,'#b0acb4');R(a,b+1,3,1,'#7c7884')}
      else if(ch===','&&z<.3&&nur(a,b,4,3,A.weg)){R(a,b,2,1,'#d8bc90');R(a,b+1,3,1,'#8a6a42')}}
    if((ch==='q'||ch==='.'&&!see)&&nah&&!stadt&&rr(20)<.38)for(let k=0;k<4;k++){const a=X+2+k*3+(rr(k+21)*2|0),b=Y+3+(rr(k+25)*5|0);if(!nur(a,b+6,1,1,A.schlamm)&&!nur(a,b+6,1,1,A.gras))continue;R(a,b,1,8,k%2?'#8aa850':'#6c8a3c');if(k%2)R(a,b-1,1,3,'#6a4426')}
    if(ch==='s'){if(rr(30)<.16&&nur(X+5,Y+8,4,3,A.sand)){R(X+5,Y+9,4,2,'#f6eee6');R(X+6,Y+8,2,1,'#f6eee6');R(X+6,Y+10,1,1,'#c09080')}}
    if(ch==='n'&&rr(31)<.3){const a=X+3+(rr(32)*7|0),b=Y+5+(rr(33)*6|0);if(nur(a,b,6,2,A.schnee)){R(a,b,5,1,'#ffffff');R(a+1,b+1,5,1,'#bccadc')}}
    if(ch==='c'&&key!=='hoehle'&&rr(34)<.2){const a=X+4+(rr(35)*6|0),b=Y+5+(rr(36)*6|0);if(nur(a,b,4,3,A.hoehlenboden)){R(a,b,3,2,'#7d748a');R(a,b+2,4,1,'#353040')}}
  }
  // Holzbrücke, wo ein Weg durch den Fluss führt
  if(!stadt)for(let y=0;y<mh;y++)for(let x=1;x<mw-1;x++)if(at(x,y)===','&&at(x-1,y)==='~'&&at(x+1,y)==='~'){const X=x*16,Y=y*16;
    R(X-2,Y-3,20,22,'#2c1c10');for(let k=0;k<5;k++){R(X-1,Y-2+k*4,18,3,k%2?'#8a6238':'#9a7044');R(X-1,Y-2+k*4,18,1,'#b88a58')}for(const a of[-2,16]){R(X+a,Y-6,2,24,'#6a4626');R(X+a,Y-6,1,24,'#a47848');for(const b of[-7,5,16])R(X+a-(a<0?1:0),Y+b,3,4,'#4a2e18')}}
  // Stege und Boote schwimmen über dem Wasser
  for(let y=0;y<mh;y++)for(let x=0;x<mw;x++){const ch=at(x,y),X=x*16,Y=y*16;if(ch==='p')lsSteg(R,X,Y,at(x+1,y)!=='p',(x+y)%2);else if(ch==='b')lsBoot(R,X,Y)}
  // Bäume zuletzt, von hinten nach vorn, damit die Kronen sich überlappen
  const kahl=key==='kessel';
  for(let y=0;y<mh;y++)for(let x=0;x<mw;x++){const ch=at(x,y);if(ch==='T'){const T_=(a,b)=>at(x+a,y+b)==='T';lsBaum(R,x*16,y*16,lsRnd(x,y,251),y===0||T_(0,-1)?6:2,T_(0,1)&&T_(1,0)&&T_(-1,0)&&T_(0,-1),key,kahl)}else if(ch==='Y')lsTanne(R,x*16,y*16,at(x,y-1)==='Y'||at(x,y-1)==='G'?6:3,1);
    else if((ch==='J'||ch==='G')&&key!=='grab'&&[[0,1],[1,0],[-1,0],[0,-1],[1,1],[-1,1]].every(([a,b])=>at(x+a,y+b)===ch)){const z=lsRnd(x,y,261);if(ch==='J'){if(z<.62)lsDorn(R,x*16+(z*20|0)-4,y*16+(z*50|0)%7-2,z)}else if(z<.42)lsZacke(R,x*16+(z*20|0)-3,y*16,z)}}
  const L={rows,c,w,h,nass:nassFelder,schaum:schaumDa?schaum:null,wasser:lsWelle(lsWasserArt(key)),mw,B};
  if(LS_NACH[key]&&!rand)LS_NACH[key](t,L,R);
  return L}

/* ---------- Bäume, Steine, Blumen, Stege ---------- */
function lsBaum(R,x,y,z,hoch,dicht,key,kahl){
  if(kahl){// verkohlter Baum
    R(x+3,y+13,11,3,'rgba(10,6,6,.35)');R(x+6,y+1,4,14,'#1a1210');R(x+7,y+2,2,13,'#3a2c26');R(x+2,y+3,5,2,'#1a1210');R(x+2,y,2,4,'#1a1210');R(x+9,y+6,5,2,'#1a1210');R(x+12,y+2,2,5,'#1a1210');R(x+5,y-2,2,4,'#1a1210');R(x+5,y+14,7,2,'#1a1210');return}
  if(/wald|garten|moor/.test(key)?z<.34:z<.16)return lsTanne(R,x,y,hoch,0);
  const F=dicht?['#17401f','#1f5128','#2a6330','#37753a']:z<.5?['#1d4c24','#28642e','#38803a','#5aa84e']:z<.8?['#224f22','#336b2c','#4a8636','#74ae50']:['#1a4a30','#23603a','#327a48','#54a05c'],o=y-hoch;
  R(x+2,y+13,13,3,'rgba(16,30,12,.4)');R(x+6,y+9,5,6,'#2a1a10');R(x+7,y+9,3,6,'#6a4629');R(x+7,y+9,1,6,'#8a6040');R(x+5,y+14,7,1,'#3e2817');
  // Krone aus gestapelten Reihen: [Abstand oben, links, Breite]
  const H=11+hoch,K=[[5,7],[3,11],[2,13],[1,14]];
  for(let j=0;j<H;j++){const r=K[Math.min(j,3)],u=H-1-j,s=u===0?[4,9]:u===1?[2,13]:r,zx=(j%5===3?-1:0),a=x+s[0]+zx,b=s[1]-zx;R(a-1,o+j,b+2,1,'#0f2a16');R(a,o+j,b,1,j>H-4?F[0]:F[1])}
  R(x+5,o-1,7,1,'#0f2a16');
  for(const[a,b,c,d]of[[3,1,8,4],[2,5,6,3],[9,4,5,3]])R(x+a,o+b,c,d,F[2]);
  for(const[a,b,c]of[[4,1,4],[3,3,3],[10,4,3],[3,6,2]])R(x+a,o+b,c,1,F[3]);
  for(const[a,b]of[[8,3],[6,6],[12,8],[4,9],[9,9]])R(x+a,o+b,2,1,F[0]);
  if(z>.93&&!dicht)for(const[a,b]of[[4,5],[10,2],[8,7],[12,6]])R(x+a,o+b,2,2,'#d8483a')}
function lsTanne(R,x,y,hoch,schnee){const o=y-hoch,F=schnee?['#1c3a32','#2a5244','#3c6a56']:['#143a22','#1e4e2c','#2f6a3c'];
  R(x+2,y+13,13,3,schnee?'rgba(90,110,140,.4)':'rgba(16,30,12,.4)');R(x+6,y+11,4,4,'#3e2817');R(x+7,y+11,1,4,'#6a4629');
  const H=13+hoch;for(let j=0;j<H;j++){const st=j%Math.ceil(H/3),q=Math.min(7,Math.round(1+j*.32+st*.55));R(x+8-q-1,o+j,q*2+2,1,'#0c2216');R(x+8-q,o+j,q*2,1,st>Math.ceil(H/3)-2?F[0]:F[1]);R(x+8-q+1,o+j,Math.max(1,q-1),1,F[2]);if(schnee&&st<3)R(x+8-Math.max(1,q-1),o+j,Math.max(2,q+(st?0:1)),1,st===2?'#c8d6e6':'#ffffff')}
  R(x+7,o-1,2,1,'#0c2216')}
function lsStein(R,x,y,z,schnee){R(x+1,y+12,15,3,'rgba(20,24,16,.35)');const G=['#4a4856','#6e6c7c','#8c8a9a','#b0aebc'];
  for(const[a,b,w,h]of z<.5?[[2,4,11,10],[9,8,6,6]]:[[1,8,7,6],[5,3,10,11]]){R(x+a+1,y+b-1,w-2,h+2,'#23212c');R(x+a-1,y+b+1,w+2,h-1,'#23212c');R(x+a,y+b+1,w,h-1,G[1]);R(x+a+1,y+b,w-2,2,G[2]);R(x+a+1,y+b,Math.max(2,w>>1),1,schnee?'#ffffff':G[3]);R(x+a,y+b+3,2,h-5,G[2]);R(x+a+w-3,y+b+3,3,h-4,G[0]);R(x+a,y+b+h-2,w,2,G[0])}
  if(!schnee){R(x+4,y+11,3,2,'#5a8a44');R(x+5,y+11,1,1,'#7aae5a')}}
function lsBlumen(R,x,y,rr,nur,gras){const F=[['#f4e25c','#d89a28'],['#f08aa8','#c04a70'],['#ffffff','#e8c850'],['#9ad0ff','#4a80c8'],['#c89aff','#7a4ab8']];
  for(let k=0;k<6;k++){const a=x+1+(k%3)*5+(rr(k+40)*3|0),b=y+2+(k>2?7:0)+(rr(k+50)*4|0),[c,d]=F[rr(k+60)*5|0];if(!nur(a-1,b-1,5,6,gras))continue;
    R(a+1,b+3,1,2,'#2f6b2a');R(a,b+4,1,1,'#3f7f34');R(a+1,b,1,3,c);R(a,b+1,3,1,c);R(a+1,b+1,1,1,d)}}
function lsNetz(R,x,y){R(x+1,y+14,15,2,'rgba(20,24,16,.3)');for(const a of[1,13]){R(x+a,y,3,16,'#2c1a0e');R(x+a+1,y,1,15,'#9a7044')}R(x+2,y+1,13,2,'#2c1a0e');R(x+2,y+1,13,1,'#9a7044');
  for(let j=0;j<9;j++)for(let i=0;i<9;i++)if((i+j)%3===0||(i-j+12)%3===0)R(x+4+i,y+3+j,1,1,j%4===0?'#f0e4c4':'#c4b48c');for(const i of[4,8,12])R(x+i-1,y+12,2,2,'#c8542e')}
function lsDorn(R,x,y,z){// Dornbusch auf den Felsen der Klamm
  const w=9+(z*17|0)%6;R(x+2,y+11,w+3,3,'rgba(10,24,12,.45)');for(let j=0;j<10;j++){const q=Math.round(w*Math.sqrt(1-Math.pow((j-6)/7.5,2)));R(x+((w-q)>>1)+1,y+2+j,q+2,1,'#12301a');R(x+((w-q)>>1)+2,y+2+j,q,1,j<4?'#3f7a38':j<8?'#2f6330':'#214a26')}
  for(let k=0;k<5;k++){const a=x+2+(z*97*(k+1)|0)%w,b=y+3+(z*61*(k+2)|0)%7;R(a,b,2,1,'#64a04c');R(a+1,b+2,1,1,'#17381c')}if(z<.2)for(const[a,b]of[[4,5],[8,7]])R(x+a,y+b,2,2,'#b03a58')}
function lsZacke(R,x,y,z){// Felsspitze mit Schneehaube
  const h=11+(z*40|0)%6;R(x+2,y+14,15,2,'rgba(70,90,120,.35)');for(let j=0;j<h;j++){const q=1+Math.round(j*.55),b=y+15-h+j;R(x+8-q-1,b,q*2+2,1,'#3c4150');R(x+8-q,b,q,1,j<h*.45?'#ffffff':'#8a92a4');R(x+8,b,q,1,j<h*.35?'#c4d2e4':'#5e6476')}}
function lsSteg(R,x,y,ende,v){R(x,y+14,16,4,'rgba(6,16,40,.4)');R(x,y,16,15,'#3a2414');for(let i=0;i<4;i++){R(x+i*4,y+1,3,12,(i+v)%2?'#94704a':'#a47e54');R(x+i*4,y+1,1,12,'#bc9668');R(x+i*4+1,y+3+(i*3+v*4)%8,1,1,'#5a3e24')}
  R(x,y+2,16,1,'#7a5836');R(x,y+11,16,1,'#7a5836');if(v||ende){for(const b of[-3,11]){R(x+(ende?12:6),y+b,4,6,'#2c1a0e');R(x+(ende?13:7),y+b+1,2,5,'#7a5432');R(x+(ende?13:7),y+b,2,1,'#e8e0d0')}}}
function lsBoot(R,x,y){R(x-1,y+13,18,3,'rgba(6,16,40,.4)');for(let j=0;j<7;j++){const w=16-(j>3?(j-3)*2:0);R(x+8-w/2-1,y+7+j,w+2,1,'#2c1a0e');R(x+8-w/2,y+7+j,w,1,j===0?'#c08a54':j%3===2?'#6a4022':'#8a5a32')}
  R(x+2,y+8,12,1,'#4a2c16');R(x+7,y-7,2,15,'#2c1a0e');R(x+7,y-7,1,15,'#8a5a32');for(let j=0;j<11;j++){const q=2+Math.round(j*.55);R(x+9,y-6+j,q,1,j===10?'#c8bfae':'#f2ecdf');if(j===4||j===5)R(x+9,y-6+j,q,1,'#4a80b8')}}

/* ---------- Auf den Bildschirm ---------- */
// Wo die Kamera steht (linke obere Ecke). Ist die Karte schmaler als das Bild, sitzt sie in der Mitte.
function kamera(kw,kh){return[kw<W?Math.floor((kw-W)/2):Math.max(0,Math.min(kw-W,P.px+8-W/2)),Math.max(0,Math.min(kh-H,P.py+8-H/2))]}
// Breitbild auf schmalen Karten: Der Rand läuft links und rechts weiter (Wald bleibt Wald, Meer bleibt Meer).
// Gemalt wird ein schmaler Streifen: LR_N Randfelder, 3 echte Felder, 3 echte Felder, LR_N Randfelder.
const LR_N=5,lsRaender=new Map();
function landRand(key){
  const rows=MAPS[key].rows,alt=lsRaender.get(key);if(alt&&alt.rows===rows)return alt;
  const r=lsMalen(key,rows.map(z=>z[0].repeat(LR_N)+z.slice(0,3)+z.slice(-3)+z[z.length-1].repeat(LR_N)),1);r.rows=rows;r.kw=rows[0].length*16;
  lsRaender.delete(key);lsRaender.set(key,r);if(lsRaender.size>4)lsRaender.delete(lsRaender.keys().next().value);return r}
// Mit Wasserbild: nur das Wasser darunter. Ohne: das Land, nach außen dunkler
function randZeichnen(r,ox,oy,wasser){
  const b=LR_N*16,h=Math.min(H,r.h-oy);
  for(const[q,x]of[[0,-ox-b],[r.w-b,r.kw-ox]]){
    if(wasser){for(const i of r.nass){const a=(i%r.mw)*16-q,c=(i/r.mw|0)*16-oy;if(a>=0&&a<b&&c>-16&&c<H)g.drawImage(wasser,(i%r.mw&1)*16,((i/r.mw|0)&1)*16,16,16,x+a,c,16,16)}continue}
    if(r.schaum){g.globalAlpha=.55+.4*Math.sin(now/900);g.drawImage(r.schaum,q,oy,b,h,x,0,b,h);g.globalAlpha=1}
    g.drawImage(r.c,q,oy,b,h,x,0,b,h);
    const G=g.createLinearGradient(q?r.kw-ox:-ox,0,q?W:0,0);G.addColorStop(0,'rgba(8,6,20,0)');G.addColorStop(1,'rgba(8,6,20,.45)');g.fillStyle=G;g.fillRect(x,0,b,h)}}
function landZeichnen(ox,oy){
  const L=landBild(S.map),f=Math.floor(now/400)%4,b=L.wasser[f];
  if(L.nass.size)for(let y=Math.floor(oy/T);y<=(oy+H)/T;y++)for(let x=Math.floor(ox/T);x<=(ox+W)/T;x++)if(L.nass.has(y*L.mw+x))g.drawImage(b,(x&1)*16,(y&1)*16,16,16,x*T-ox,y*T-oy,16,16);
  const sx=Math.max(0,ox),sy=Math.max(0,oy),sw=Math.min(W,L.w-sx),sh=Math.min(H,L.h-sy);
  const rd=ox<0&&landRand(S.map);if(rd)randZeichnen(rd,ox,oy,b);
  lichtWasser(ox,oy,L);
  if(L.schaum){g.globalAlpha=.55+.4*Math.sin(now/900);g.drawImage(L.schaum,sx,sy,sw,sh,sx-ox,sy-oy,sw,sh);g.globalAlpha=1}
  g.drawImage(L.c,sx,sy,sw,sh,sx-ox,sy-oy,sw,sh);if(rd)randZeichnen(rd,ox,oy);
  lichtBoden(ox,oy,L);
  if(LS_LEBEN[S.map])LS_LEBEN[S.map](ox,oy)}
