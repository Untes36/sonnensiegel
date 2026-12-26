// Sunseal · Zerfall: Was besiegt wird, vergeht nach seiner Art (Stein, Knochen, Laub, Federn, Asche, Licht …)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach bewegung.js und wetter.js, vor start.js).
/* Regeln, damit das Bild zur Geschichte passt und nichts vorwegnimmt:
   - Alles, was das Siegel als Schatten zeigt, wird zur selben violetten Asche, wie der Orden es lehrt. Kein Unterschied verrät,
     wer dahintersteckt. Ohne Siegel fallen dieselben Leute einfach um.
   - Menschen zerfallen nie.
   - Wer nach dem Kampf noch spricht, lebt oder vor dem Kael erst entscheidet, bleibt im Bild und sinkt nur zu Boden (ZF_BLEIBT).
   Ein neuer Gegner braucht einen Eintrag in ZF_ART, wenn er weder Mensch noch Schatten ist, und einen in ZF_BLEIBT, wenn er überlebt. */
const ZF_ART={
  golem:'stein',steinwaechter:'stein',wyrm:'stein',
  skelett:'knochen',knochenbanner:'knochen',archivar:'knochen',huegelkoenig:'knochen',krabbe:'panzer',
  schrat:'laub',wurzler:'laub',dornmutter:'duerr',
  harpyie:'federn',kraehe:'federn',kraehenkoenigin:'federn',
  schleim:'schleim',schlick:'schleim',tinte:'schleim',
  aschhund:'glut',aschwurm:'glut',vampir:'glut',vampirin:'glut',
  schatten:'rauch',nachtmahr:'rauch',schattenhund:'rauch',schattenreiter:'rauch',gkecho:'rauch',
  sirene:'schaum',sirenep:'schaum',sirenem:'schaum',
  sternkoloss:'stern',
  scheuche:'stroh',rostwache:'panzer',glutgeist:'glut',eisgeist:'eis',moorhexe:'schlamm',nebeleule:'federn',alraune:'duerr',fangbluete:'laub',buchbeisser:'seiten',
  eisenjungfrau:'panzer',kristallskorpion:'panzer',grabwicht:'rauch',grottenolm:'wasser',marmorengel:'stein',
  kroete:'tier',spinne:'tier',flatter:'tier',kriegswolf:'tier',kellerratte:'tier',
  // Menschen in anderer Gestalt und der Keiler, der in der Geschichte einfach umfällt
  werwolf:'fall',werwolfalt:'fall',halbwolf:'fall',halbwoelfin:'fall',rwblut:'fall',rwbleich:'fall',rwkette:'fall',kgkeiler:'fall'};
// Schatten, deren Ende die Geschichte anders erzählt als mit Asche
const ZF_SCHATTEN={gunnar:'eis',hauke:'wasser',bertold:'schlamm'};
const ZF_BLEIBT=new Set(['hexe','tarek','schattenpaar','hungerkoenigin','kgfaehr','kgghul','kgwurm','kgsack','kghirsch','kgjaegerin',
  'minenwyrm','arenawyrm','urdrache','sturmkoenigin','mondlose','rittmeister','heimweh','rattenkoenig',
  'wvesper','wilvar','wlinnar','wmarun','wodrun','wysmera','wrhovan']);
function zfArt(e){
  const d=e.d,schatten=S.seal&&!trueF(d)&&!unveil();
  if(ZF_BLEIBT.has(e.id))return'bleibt';
  if(schatten)return ZF_SCHATTEN[e.id]||'asche';
  if(d.human||!trueF(d))return d.boss?'bleibt':'fall';
  return ZF_ART[e.id]||'tier'}
const ZF_TEXT={asche:['{0} zerfällt zu Asche.'],fall:['{0} bricht zusammen.'],tier:['{0} bricht zusammen.'],
  bleibt:['{0} sinkt zu Boden.','{0} sinks to the ground.'],stein:['{0} zerbirst zu Geröll.','{0} shatters into rubble.'],eis:['{0} zerbirst in Eis und Schnee.','{0} bursts into ice and snow.'],
  knochen:['{0} fällt klappernd auseinander.','{0} falls apart with a clatter.'],panzer:['{0} zerspringt in Scherben.','{0} cracks to pieces.'],
  laub:['{0} zerfällt zu Laub.','{0} scatters into leaves.'],duerr:['{0} verdorrt.','{0} withers away.'],stroh:['{0} fällt zu einem Haufen Stroh zusammen.','{0} collapses into a heap of straw.'],seiten:['{0} zerfällt in lose Seiten.','{0} falls apart into loose pages.'],federn:['{0} vergeht in einer Wolke aus Federn.','{0} vanishes in a cloud of feathers.'],
  schleim:['{0} zerfließt.','{0} melts into a puddle.'],glut:['{0} verglüht.','{0} burns away to embers.'],rauch:['{0} verweht wie Rauch.','{0} drifts away like smoke.'],
  schaum:['{0} wird zu Meerschaum.','{0} turns to sea foam.'],stern:['{0} zerfällt zu Sternenstaub.','{0} crumbles into stardust.'],
  wasser:['{0} stürzt ins Wasser.','{0} plunges into the water.'],schlamm:['{0} versinkt im Schlamm.','{0} sinks into the mud.']};
for(const k in ZF_TEXT)if(ZF_TEXT[k][1])fRegel(...ZF_TEXT[k]);
const zfText=e=>ZF_TEXT[e.zfA||zfArt(e)][0].replace('{0}',eName(e));

/* ---------- Bausteine ---------- */
const ZF={an:1};
const zfR=(i,n)=>{const v=Math.sin(i*127.1+n*311.7)*43758.5453;return v-Math.floor(v)};
const zfGl=k=>k<=0?0:k>=1?1:k*k*(3-2*k);
const zfMix=(a,b,k)=>`rgb(${a[0]+(b[0]-a[0])*k|0},${a[1]+(b[1]-a[1])*k|0},${a[2]+(b[2]-a[2])*k|0})`;
const zfHex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
// c Farben (glühender Rand, dann Ziel), ms Dauer, klang [Filter, Höhe, Güte, Länge, Lautstärke]
const ZF_WERK={
  asche:{ms:1500,c:['#ff6a9a','#4b206b','#241038'],klang:['highpass',2400,.5,.9,.05]},
  glut:{ms:1500,c:['#ffd070','#ff6a20','#3a2a28'],klang:['bandpass',1500,.6,1,.07]},
  rauch:{ms:1600,c:['#6a5aa8','#2a2250','#100c20'],klang:['lowpass',420,.8,1.2,.12]},
  stern:{ms:1900,c:['#ffffff','#a8c8ff','#5a70d8'],klang:['highpass',5200,2,1.1,.05]},
  tier:{ms:1700,c:['#fff4c0','#ffe08a','#c8e88a'],klang:['lowpass',300,1,.3,.2]},
  schaum:{ms:1700,c:['#ffffff','#bfeef4','#6ac0d0'],klang:['bandpass',3200,.5,1.1,.06]},
  federn:{ms:1900,klang:['bandpass',1100,.7,.5,.1]},
  laub:{ms:1900,c:['#5a8a3a','#8aa83e','#c08a34','#7a5a2a'],klang:['bandpass',2800,.6,.9,.08]},
  duerr:{ms:1900,c:['#6a5038','#8a6a40','#4a3828','#a08050'],klang:['bandpass',2300,.6,1,.08]},
  stroh:{ms:1900,c:['#d8b04c','#f0d078','#b08838','#8a6430'],klang:['bandpass',2600,.6,.9,.08]},
  seiten:{ms:2100,c:['#f4e8c8','#e0cca0','#ffffff','#c8b088'],klang:['bandpass',3000,.5,1,.08]},
  schleim:{ms:1500,klang:['lowpass',700,4,.6,.2]},
  stein:{ms:1700,klang:['lowpass',260,1.2,.8,.4]},eis:{ms:1700,klang:['highpass',3600,2,.6,.09]},
  knochen:{ms:1700,klang:['bandpass',1700,5,.12,.3]},panzer:{ms:1600,klang:['bandpass',1200,3,.2,.25]},
  wasser:{ms:1500,klang:['lowpass',900,.7,.9,.22]},schlamm:{ms:2000,klang:['lowpass',380,3,1,.22]},
  bleibt:{ms:700}};
// was die Lüge des Siegels sonst noch ist: Frost, Meer, Wald oder Licht glimmt in der Asche nach
const ZF_HAUCH={schnee:'#cfeaff',frostwolf:'#cfeaff',frosttroll:'#cfeaff',netz:'#6ad0e0',gischt:'#6ad0e0',salz:'#e8f0f0',dorn:'#8ad06a',pilz:'#a8c060',moorleiche:'#8aa860',sumpfhexe:'#8aa860',
  kerze:'#ffd070',irrlicht2:'#ffd070',fackelgeist:'#ff9a40',hungerschatten:'#e0c070'};
function zfKlang(art){
  const k=(ZF_WERK[art]||{}).klang;if(!k||muted||!OPT.sfx)return;
  try{if(!audio()||AC.state!=='running'||!NZ)return;const v=VOL[OPT.sfx]*k[4];
    // Knochen und Steine klappern mehrmals, alles andere rauscht einmal
    for(const[ab,l]of art==='knochen'?[[0,1],[.13,.8],[.24,.9],[.42,.5],[.5,.35]]:art==='stein'||art==='panzer'||art==='eis'?[[0,1],[.28,.6],[.4,.4]]:[[0,1]]){
      const s=AC.createBufferSource(),f=AC.createBiquadFilter(),a=AC.createGain(),c=AC.currentTime+ab*spdF(),D=k[3]*spdF();s.buffer=NZ;s.loop=true;f.type=k[0];f.frequency.value=k[1]*(1+(ab*7%1-.5)*.3);f.Q.value=k[2];
      a.gain.setValueAtTime(.0001,c);a.gain.linearRampToValueAtTime(v*l,c+.02);a.gain.exponentialRampToValueAtTime(.0001,c+D);s.connect(f).connect(a).connect(AC.destination);s.start(c,Math.random()*.5);s.stop(c+D+.03)}
  }catch(e){}}
const zfLein=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};

/* ---------- Beginn: ein Bild der Figur wird zerlegt ---------- */
// Meldet true, wenn der Zerfall das Vergehen übernimmt. Sonst bleibt alles wie früher (umfallen und verblassen)
function zfBeginn(e){
  if(!ZF.an||!e.lk)return false;
  try{
    const art=e.zfA=zfArt(e);if(art==='fall')return false;
    const b=B,zu=T0()+120;e.zf={art,t0:zu,ms:ZF_WERK[art].ms*spdF()*(e.d.boss&&art!=='bleibt'?1.25:1)};
    setTimeout(()=>{if(B!==b)return;zfKlang(art);const[x,y]=eC(e),[fx_,fy]=eF(e);
      if(art==='asche'){fxAsh(e);fxRing(x,y,'#d070ff');B.flashAll=T0()+70}
      else if(art==='stein'||art==='eis'){shake(e.d.boss?7:3,e.d.boss?600:260);fxDust(fx_,fy);fxDust(fx_-e.s*8,fy)}
      else if(art==='bleibt'||art==='tier'||art==='knochen')fxDust(fx_-e.s*8,fy)},120);
    return true}catch(f){console.error('Zerfall: '+f.message);delete e.zf;e.zfA='fall';return false}}
function zfBild(e,z){
  const schatten=S.seal&&!trueF(e.d)&&!unveil(),k=gbKasten(e.lk),r=22,x0=Math.floor(k.x)-r,y0=Math.floor(k.y)-r,w=Math.ceil(k.w)+r*2,h=Math.ceil(32-y0)+6;
  const c=zfLein(w,h),t=c.getContext('2d',{willReadFrequently:true}),knie=z.art==='bleibt'&&bwArt(e.lk)==='mensch';
  const alt=now,{zw,bw,...lk}=e.lk,o=knie?{...lk,pose:'kneel',eye:'hurt',fr:0,sw:0}:{...lk,pose:'hurt',eye:'hurt',fr:0,sw:0};
  fig(knie?bwFigur({},o):BW.an&&e.bwL&&e.bwL.pose==='hurt'?e.bwL:o,-x0,-y0,1,{hd:1,ctx:t,flip:!e.lk.dog!==!!e.back,shadow:schatten,noAura:1,still:1});
  z.c=c;z.x0=x0;z.y0=y0;z.w=w;z.h=h;z.boden=32-y0;// Boden im Bild
  const D=t.getImageData(0,0,w,h).data;z.D=D;let l=w,o_=h,re=0,u=0,n=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(D[(y*w+x)*4+3]>40){n++;if(x<l)l=x;if(x>re)re=x;if(y<o_)o_=y;if(y>u)u=y}
  if(!n)throw new Error('leeres Bild');
  z.k=[l,o_,re+1,u+1];z.n=n;z.rest=zfLein(w,h);z.rt=z.rest.getContext('2d');z.rt.drawImage(c,0,0)}
// Kleine Vierecke mit eigener Farbe
function zfZellen(z,max){
  const{D,w}=z,[l,o,r,u]=z.k;let q=Math.max(1,Math.ceil(Math.sqrt(z.n/max)));z.q=q;z.z=[];
  for(let y=o;y<u;y+=q)for(let x=l;x<r;x+=q){let R=0,G=0,E_=0,n=0;for(let j=y;j<Math.min(u,y+q);j++)for(let i=x;i<Math.min(r,x+q);i++){const p=(j*w+i)*4;if(D[p+3]>40){R+=D[p];G+=D[p+1];E_+=D[p+2];n++}}
    if(n)z.z.push({x,y,c:[R/n,G/n,E_/n],i:z.z.length})}
  return z.z}
// Brocken: jeder Bildpunkt gehört zum nächsten Kern
function zfBrocken(z,n,hell){
  const{D,w,h,k:[l,o,r,u]}=z,K=[];for(let i=0,v=0;K.length<n&&v<n*30;v++){const x=l+zfR(v,1)*(r-l)|0,y=o+zfR(v,2)*(u-o)|0;if(D[(y*w+x)*4+3]>40)K.push({kx:x,ky:y,i:i++,l:w,o:h,r:0,u:0,p:[]})}
  for(let y=o;y<u;y++)for(let x=l;x<r;x++){const a=(y*w+x)*4;if(D[a+3]<=40)continue;let b=null,m=1e9;for(const q of K){const d=(x-q.kx)**2+((y-q.ky)*1.15)**2;if(d<m){m=d;b=q}}
    b.p.push([x,y,a]);if(x<b.l)b.l=x;if(x>b.r)b.r=x;if(y<b.o)b.o=y;if(y>b.u)b.u=y}
  z.b=K.filter(b=>b.p.length>3).map(b=>{const bw=b.r-b.l+1,bh=b.u-b.o+1,I=new ImageData(bw,bh),da=new Set(b.p.map(p=>p[0]+','+p[1]));
    for(const[x,y,a]of b.p){const q=((y-b.o)*bw+x-b.l)*4,f=!da.has(x+1+','+y)||!da.has(x+','+(y+1))?.62:!da.has(x-1+','+y)||!da.has(x+','+(y-1))?1.25:1;for(let i=0;i<3;i++)I.data[q+i]=Math.min(255,(hell?D[a+i]*.7+hell[i]*(.3+.35*zfR(b.i,8)):D[a+i])*(hell&&f<1?.4:f)+(hell&&f>1?40:0));I.data[q+3]=255}
    const c=zfLein(bw,bh);c.getContext('2d').putImageData(I,0,0);return{c,w:bw,h:bh,x:b.l+bw/2,y:b.o+bh/2,i:b.i}})}
function zfVorbereiten(e,z){
  zfBild(e,z);const sparsam=OPT.licht===0,art=z.art;
  if(art==='stein'||art==='eis'||art==='knochen'||art==='panzer')zfBrocken(z,Math.min(34,Math.max(12,Math.round(z.n/(art==='knochen'?38:70)))),art==='eis'?[190,232,255]:null);
  else if(art==='federn')zfZellen(z,sparsam?45:80);
  else if(art==='laub'||art==='duerr'||art==='stroh'||art==='seiten')zfZellen(z,sparsam?110:220);
  else if(art!=='bleibt'&&art!=='schleim'&&art!=='wasser'&&art!=='schlamm')zfZellen(z,sparsam?220:e.s>2?1000:560);
  if(art==='schleim'){const v=[0,0,0];let n=0;for(let i=0;i<z.D.length;i+=16)if(z.D[i+3]>40){n++;for(let j=0;j<3;j++)v[j]+=z.D[i+j]}z.f=v.map(q=>q/Math.max(1,n))}
  z.D=null}

/* ---------- Malen ---------- */
// X/Y: Lage des Bildes auf der Bühne, s Größe, k 0..1 Verlauf (danach geht es bis 1 bei liegenden Resten weiter)
const zfSchicht=(z,X,Y,s,c=z.rest)=>g.drawImage(c,X,Y,z.w*s,z.h*s);
function zfSchatten(e,z,X,Y,s,a){if(a<=0)return;g.fillStyle=`rgba(0,0,0,${.25*a})`;g.beginPath();g.ellipse(e.x+(e.ox||0)+e.s*12,Y+z.boden*s-2,s*8,s*1.5,0,0,7);g.fill()}
// Auflösen in kleine Teile: start(p) sagt, wann ein Teil sich löst, weg(p,v,z) wohin es geht
function zfTeile(z,X,Y,s,k,start,dauer,malen){
  const q=z.q;for(const p of z.z){if(p.los==null)p.los=start(p);const v=(k-p.los)/dauer;if(v<=0)continue;if(!p.ab){p.ab=1;z.rt.clearRect(p.x,p.y,q,q)}}
  zfSchicht(z,X,Y,s);
  for(const p of z.z){const v=(k-p.los)/dauer;if(v<=0||v>=1)continue;malen(p,v,X+p.x*s,Y+p.y*s,q*s)}
  g.globalAlpha=1}
const zfPunkt=(x,y,b,c,a)=>{if(a<=0||b<.3)return;g.globalAlpha=Math.min(1,a);g.fillStyle=c;g.fillRect(x,y,b,b)};
const ZF_MALEN={
  // von oben nach unten, der Rand glüht, der Wind trägt die Asche fort
  asche(e,z,X,Y,s,k){const[,o,,u]=z.k,C=z.C,H=ZF_HAUCH[e.id];
    zfTeile(z,X,Y,s,k,p=>(p.y-o)/(u-o)*.5+zfR(p.i,3)*.14,.36,(p,v,x,y,b)=>{const w=v*v,r=zfR(p.i,4),f=v<.16?C[0]:zfMix(p.c.map(q=>q*.6),C[r>.5?1:2],Math.min(1,v*2.2));
      zfPunkt(x-w*(26+r*34)*Math.min(1.6,s)+Math.sin(v*7+p.i)*2,y-w*(18+zfR(p.i,5)*30)+v*3,b*(1-v*.65),H&&p.i%9===0?H:v<.16?z.C0:f,H&&p.i%9===0?1.4-v*1.4:1.5-v*1.5)})},
  glut(e,z,X,Y,s,k){const[,o,,u]=z.k,C=z.C;
    zfTeile(z,X,Y,s,k,p=>(u-p.y)/(u-o)*.42+zfR(p.i,3)*.2,.36,(p,v,x,y,b)=>{const r=zfR(p.i,4),glimmt=r>.72;
      if(glimmt)zfPunkt(x+Math.sin(v*6+p.i)*4,y-v*(30+r*36),Math.max(1,b*(.8-v*.5)),v<.5?z.C0:z.C1,1.6-v*1.6);
      // der Rest rieselt als Asche herunter
      else zfPunkt(x+(r-.5)*8*v,Math.min(Y+z.boden*s-1-zfR(p.i,6)*3,y+v*v*60*s),b*(1-v*.4),v<.22?z.C1:zfMix(C[1],C[2],Math.min(1,v*2)),1.7-v*1.7)})},
  rauch(e,z,X,Y,s,k){const[,o,,u]=z.k;
    zfTeile(z,X,Y,s,k,p=>(u-p.y)/(u-o)*.3+zfR(p.i,3)*.22,.48,(p,v,x,y,b)=>{const r=zfR(p.i,4);
      zfPunkt(x+Math.sin(v*5+p.y*.16)*9*v-b*v*.5,y-v*(26+r*26),b*(1+v*1.1),zfMix(p.c,z.C[r>.6?0:1],Math.min(1,v*1.5)),(1-v)*.55)})},
  stern(e,z,X,Y,s,k){const mx=(z.k[0]+z.k[2])/2,my=(z.k[1]+z.k[3])/2;
    zfTeile(z,X,Y,s,k,p=>.12+Math.hypot(p.x-mx,p.y-my)/60*.3+zfR(p.i,3)*.2,.42,(p,v,x,y,b)=>{const r=zfR(p.i,4),fun=.55+.45*Math.sin(now/60+p.i*2),n=Math.max(1,b*(1-v)*.7),X_=x+(r-.5)*26*v,Y_=y+v*8-v*v*(20+r*50);
      zfPunkt(X_,Y_,n,r>.7?z.C0:r>.35?z.C1:z.C2,(1.5-v*1.5)*fun);if(p.i%11===0){zfPunkt(X_-1.5,Y_,1,z.C0,(1-v)*fun);zfPunkt(X_+n+.5,Y_,1,z.C0,(1-v)*fun);zfPunkt(X_+n/2-.5,Y_-1.5,1,z.C0,(1-v)*fun);zfPunkt(X_+n/2-.5,Y_+n+.5,1,z.C0,(1-v)*fun)}})},
  // Tiere sacken zusammen und gehen als warme Lichter fort
  tier(e,z,X,Y,s,k){const f=zfGl(k/.2),h=1-.42*f,br=1+.1*f,by=z.boden;g.save();g.translate(X+z.w*s/2,Y+by*s);g.scale(br,h);g.translate(-X-z.w*s/2,-Y-by*s);
    zfTeile(z,X,Y,s,k,p=>.34+zfR(p.i,3)*.3,.36,(p,v,x,y,b)=>{const r=zfR(p.i,4);if(r<.45){zfPunkt(x,y,b*(1-v),zfMix(p.c,z.C[1],v),1-v*2);return}
      zfPunkt(x+Math.sin(v*5+p.i)*5,y-v*(24+r*44),Math.max(1,b*(.8-v*.4)),r>.85?z.C0:r>.65?z.C1:z.C2,Math.sin(Math.min(1,v*1.1)*Math.PI)*.95)});g.restore()},
  schaum(e,z,X,Y,s,k){const[,o,,u]=z.k,by=Y+z.boden*s;
    zfTeile(z,X,Y,s,k,p=>(p.y-o)/(u-o)*.42+zfR(p.i,3)*.14,.4,(p,v,x,y,b)=>{const r=zfR(p.i,4);
      if(p.i%5===0){const d=1.2+r*2.6;g.globalAlpha=Math.min(1,1.4-v*1.4);g.strokeStyle=r>.5?z.C0:z.C1;g.lineWidth=.7;g.beginPath();g.arc(x+Math.sin(v*6+p.i)*4,y-v*(20+r*30),d,0,7);g.stroke();zfPunkt(x+Math.sin(v*6+p.i)*4-d*.4,y-v*(20+r*30)-d*.4,.8,z.C0,1.4-v*1.4)}
      else zfPunkt(x+(r-.5)*16*v,Math.min(by-1-r*3,y+v*v*70*s),b*(1-v*.5),v<.25?z.C1:r>.4?z.C0:z.C1,1.3-v*1.3)});
    const a=zfGl(k/.5)*(1-zfGl((k-.75)/.25));if(a>0){g.globalAlpha=a*.7;const mx=X+(z.k[0]+z.k[2])/2*s,w=(z.k[2]-z.k[0])*s*.5;for(let i=0;i<18;i++){g.fillStyle=i%3?z.C0:z.C1;const q=zfR(i,7)*6.3,d=Math.sqrt(zfR(i,8));g.fillRect(mx+Math.cos(q)*w*d,by-1+Math.sin(q)*3*d,2,1)}g.globalAlpha=1}},
  federn(e,z,X,Y,s,k){const by=Y+z.boden*s,mx=(z.k[0]+z.k[2])/2,my=(z.k[1]+z.k[3])/2;
    zfTeile(z,X,Y,s,k,p=>zfR(p.i,3)*.22,.78,(p,v,x,y)=>{const r=zfR(p.i,4),a=Math.atan2(p.y-my,p.x-mx),st=1-(1-Math.min(1,v*3))**2,fall=Math.max(0,v-.12),wi=Math.sin(v*9+p.i),
        x_=x+Math.cos(a)*(4+r*30)*st+wi*6*fall*1.6,y_=Math.min(by-r*4,y+Math.sin(a)*(2+r*20)*st-10*st+fall*fall*92*(.6+r*.6));
      const l=y_>=by-r*4-.01,L=3.4+r*3.4,h=l?1:1+Math.abs(Math.cos(v*9+p.i))*.9;g.save();g.translate(x_,y_);g.rotate(l?(r-.5)*.5:wi*.7+(r-.5)*2);g.globalAlpha=Math.min(1,(1-v)*4);
      const blatt=(c,m,n)=>{g.fillStyle=c;g.beginPath();g.moveTo(-L*m,0);g.quadraticCurveTo(-L*.2,-n*1.5,L*m,-n*.2);g.quadraticCurveTo(L*.1,n*1.5,-L*m,0);g.fill()};
      blatt(zfMix(p.c,[0,0,0],.45),1.12,h+.8);blatt(zfMix(p.c,[255,255,255],.14),1,h);g.fillStyle=zfMix(p.c,[255,255,255],.5);g.fillRect(-L*1.3,-.3,L*1.9,.6);g.restore()})},
  laub(e,z,X,Y,s,k){const[,o,,u]=z.k,by=Y+z.boden*s,d=z.art==='duerr';
    zfTeile(z,X,Y,s,k,p=>(d?.12:0)+(p.y-o)/(u-o)*.24+zfR(p.i,3)*.14,.6,(p,v,x,y)=>{const r=zfR(p.i,4),b=by-zfR(p.i,6)*5,x_=x+Math.sin(v*7+p.i)*(d?4:9)*Math.min(1,v*2)+(r-.5)*24*v,y_=Math.min(b,y-Math.sin(Math.min(1,v*2.4)*Math.PI)*8+v*v*96*(.7+r*.6)),
        w=y_>=b?.1:v*9+p.i,c=z.C[p.i%4],h=Math.max(.6,Math.abs(Math.sin(w))*2);g.globalAlpha=Math.min(1,(1-v)*4);g.fillStyle=zfMix(p.c,c,Math.min(1,v*3+.2));g.fillRect(x_-2,y_-h/2,4,h);g.fillStyle=zfMix(c,[255,240,190],.25);g.fillRect(x_-1,y_-h/2,2,.7)})},
  // Brocken: erst Risse, dann fallen, springen und liegen bleiben
  stein(e,z,X,Y,s,k,t){const by=z.boden,art=z.art,n=z.b.length,ri=art==='knochen'?.05:.16,weich=art==='eis'?.35:art==='knochen'?.42:.24;
    const T=Math.max(0,k-ri)*z.ms/spdF()/1000,w=k<ri?Math.sin(now/18)*.7:0;
    for(const b of z.b){const r=zfR(b.i,3),q=zfR(b.i,4),ab=r*.13,t_=Math.max(0,T-ab),mx=(z.k[0]+z.k[2])/2;
      const aus=(b.x-mx)*(art==='knochen'?.2:-.12)+(q-.5)*(art==='knochen'?22:10),
        hf=(z.k[2]-z.k[0])/2,ziel=by-Math.min(b.h,b.w)*.42-Math.max(0,1-Math.abs(b.x+aus-mx)/hf)*zfR(b.i,5)*Math.min(20,hf*(art==='knochen'?.35:.6)),H=Math.max(0,ziel-b.y),vy=-(8+r*(art==='eis'?46:26)),G=230,tf=(-vy+Math.sqrt(vy*vy+2*G*H))/G;let y,dreh;
      // drei Sprünge, jeder kleiner
      let rest=t_,v=vy,yy=b.y,liegt=false;if(rest<tf)y=yy+v*rest+G/2*rest*rest;else{rest-=tf;v=Math.sqrt(2*G*H+vy*vy)*weich;y=ziel;liegt=true;for(let i=0;i<3;i++){const d=2*v/G;if(rest<d){y=ziel-v*rest+G/2*rest*rest;liegt=false;break}rest-=d;v*=weich}}
      const weg=Math.min(1,t_/(tf+.35)),x=b.x+aus*(1-(1-weg)**2);dreh=(q-.5)*(art==='knochen'?7:3.2)*(1-(1-weg)**2);if(liegt)dreh=(q-.5)*(art==='knochen'?7:3.2);
      g.globalAlpha=z.rest1;g.save();g.translate(X+(x+w*(q>.5?1:-1))*s,Y+Math.min(y,ziel)*s);if(t_>0)g.rotate(dreh);g.drawImage(b.c,-b.w/2*s,-b.h/2*s,b.w*s,b.h*s);g.restore()}
    // Risse leuchten kurz auf
    if(k<ri){g.globalAlpha=.8*k/ri;g.strokeStyle=art==='eis'?'#ffffff':art==='stein'?'#ffe0a0':'#fff8e0';g.lineWidth=.8;for(let i=0;i+1<Math.min(n,14);i+=1){const a=z.b[i],b=z.b[(i*5+3)%n];if(Math.hypot(a.x-b.x,a.y-b.y)>22)continue;g.beginPath();g.moveTo(X+a.x*s,Y+a.y*s);g.lineTo(X+(a.x+b.x)/2*s+2,Y+(a.y+b.y)/2*s-1);g.lineTo(X+b.x*s,Y+b.y*s);g.stroke()}}
    // Staub oder Schneegestöber
    const v=(k-ri)/.5;if(v>0&&v<1)for(let i=0;i<22;i++){const r=zfR(i,9),q=zfR(i,10);zfPunkt(X+(z.k[0]+(z.k[2]-z.k[0])*r)*s+(r-.5)*30*v,Y+by*s-2-(q*(art==='eis'?46:18))*Math.sin(v*Math.PI/1.6),art==='eis'?1.4:2+v*3,art==='eis'?'#eaf6ff':art==='knochen'?'#d8d0b8':'#a89a86',(1-v)*(art==='eis'?.9:.4))}
    g.globalAlpha=1},
  // zerläuft von oben, die Pfütze wird breiter und versickert
  schleim(e,z,X,Y,s,k){const f=zfGl(k/.6),by=Y+z.boden*s,mx=X+(z.k[0]+z.k[2])/2*s,w=(z.k[2]-z.k[0])*s/2,a=1-zfGl((k-.72)/.28),d=zfMix(z.f,[0,0,0],.35),h=zfMix(z.f,[255,255,255],.35);
    g.globalAlpha=a*Math.min(1,f*2);g.fillStyle=d;g.beginPath();g.ellipse(mx,by-1,w*(.6+.75*f),2+3.4*f,0,0,7);g.fill();g.fillStyle=zfMix(z.f,z.f,0);g.beginPath();g.ellipse(mx,by-2,w*(.56+.7*f),1.4+2.7*f,0,0,7);g.fill();g.fillStyle=h;g.fillRect(mx-w*.6*f,by-3,w*.4*f,1);
    if(f<1){g.globalAlpha=1-Math.max(0,f-.8)*5;const o=z.k[1],u=z.boden,H=u-o;for(let y=o;y<z.k[3];y++){const v=(y-o)/H,ny=u-(u-y)*(1-f*.94),br=1+f*(.12+.5*v)+Math.sin(now/90+y*.35)*.03*Math.sin(f*Math.PI);g.drawImage(z.c,0,y,z.w,1,mx-(mx-X)*br,Y+ny*s,z.w*s*br,Math.max(.8,s*(1-f*.94)+.5))}}
    for(let i=0;i<7;i++){const v=(k*1.6-zfR(i,3)*.6)/.4;if(v>0&&v<1){const x=mx+(zfR(i,4)-.5)*w*2;g.globalAlpha=a*(1-v);g.strokeStyle=h;g.lineWidth=.8;g.beginPath();g.arc(x,by-2-v*4,1+v*2.5,0,7);g.stroke()}}g.globalAlpha=1},
  // versinkt hinter dem Rand der Pfütze
  schlamm(e,z,X,Y,s,k){const wa=z.art==='wasser',f=wa?zfGl((k-.05)/.45)**1.4:zfGl(k/.85),by=Y+z.boden*s,mx=X+(z.k[0]+z.k[2])/2*s,w=(z.k[2]-z.k[0])*s*.5,a=Math.min(1,k*8)*(1-zfGl((k-.8)/.2)),C=wa?['#1c4a6a','#3a86a8','#bfe8f4']:['#2a2418','#4a4028','#7a6c44'];
    g.globalAlpha=a;g.fillStyle=C[0];g.beginPath();g.ellipse(mx,by-2,w*1.15,5,0,0,7);g.fill();g.fillStyle=C[1];g.beginPath();g.ellipse(mx,by-2,w,3.8,0,0,7);g.fill();g.fillStyle=C[0];g.beginPath();g.ellipse(mx,by-2,w*.8,2.8,0,0,7);g.fill();
    g.globalAlpha=1;g.save();g.beginPath();g.rect(X-9,Y-60,z.w*s+18,by-Y-1+60);g.clip();if(f<1)g.drawImage(z.c,X+(wa?0:Math.sin(k*14)*1.2),Y+f*(z.boden-z.k[1]+2)*s,z.w*s,z.h*s);g.restore();
    g.globalAlpha=a;g.strokeStyle=C[2];g.lineWidth=.8;for(let i=0;i<3;i++){const v=(k*(wa?2.4:1.5)+i/3)%1;g.globalAlpha=a*(1-v)*.8;g.beginPath();g.ellipse(mx,by-2,w*(.4+v*.75),1.4+v*3.4,0,0,7);g.stroke()}
    const v=(k-.3)/.4;if(wa&&v>0&&v<1)for(let i=0;i<30;i++){const r=zfR(i,3),q=zfR(i,4);zfPunkt(mx+(r-.5)*w*2.4*(.4+v),by-3-(30+q*46)*(v*2.2-v*v*2.2),1.5+r,i%3?C[2]:C[1],(1-v)*1.6)}
    if(!wa)for(let i=0;i<8;i++){const q=(k*1.5-zfR(i,3)*.8)/.3;if(q>0&&q<1){g.globalAlpha=a*(1-q*q);g.strokeStyle=C[2];g.beginPath();g.arc(mx+(zfR(i,4)-.5)*w*1.5,by-2-q,1+q*2.4,0,7);g.stroke()}}g.globalAlpha=1},
  // wer lebt, sinkt nur nieder und atmet schwer weiter
  bleibt(e,z,X,Y,s,k){const f=zfGl(k),mensch=bwArt(e.lk)==='mensch',by=Y+z.boden*s,mx=X+z.w*s/2,at=Math.sin(now/520)*.012*f,h=1-(mensch?.02:.2)*f+at;
    g.save();g.translate(mx,by);g.transform(1+(mensch?0:.05)*f,0,(mensch?0:-.06)*f,h,0,0);g.drawImage(z.c,X-mx,Y-by,z.w*s,z.h*s);
    // etwas dunkler als die Kämpfenden
    if(!z.dkl){z.dkl=zfLein(z.w,z.h);const t=z.dkl.getContext('2d');t.drawImage(z.c,0,0);t.globalCompositeOperation='source-in';t.fillStyle='#0a0614';t.fillRect(0,0,z.w,z.h)}
    g.globalAlpha=.3*f;g.drawImage(z.dkl,X-mx,Y-by,z.w*s,z.h*s);g.restore();g.globalAlpha=1}
};
ZF_MALEN.eis=ZF_MALEN.knochen=ZF_MALEN.panzer=ZF_MALEN.stein;ZF_MALEN.duerr=ZF_MALEN.stroh=ZF_MALEN.seiten=ZF_MALEN.laub;ZF_MALEN.wasser=ZF_MALEN.schlamm;
const ZF_LIEGT={stein:1,eis:1,knochen:1,panzer:1,bleibt:1};
// Wird aus drawBattle gerufen, sobald e.dying erreicht ist. true = fertig gemalt, die alte Art entfällt
function zfMalen(e){
  const z=e.zf;if(!z)return false;
  try{
    // höchstens eine Figur je Bild zerlegen, sonst stockt ein schwaches Gerät; die nächste ist ein Bild später dran
    if(!z.c){if(ZF.bild===now)return false;ZF.bild=now;const c=(ZF_WERK[z.art].c||[]);z.C=c.map(zfHex);[z.C0,z.C1,z.C2]=c;zfVorbereiten(e,z)}
    const k=(now-z.t0)/z.ms;if(k>=1&&!ZF_LIEGT[z.art])return true;
    const s=e.s,X=e.x+(e.ox||0)+(e.kx||0)+z.x0*s,Y=e.y+(e.oy||0)+z.y0*s;
    // Brocken bleiben eine Weile liegen und verblassen dann, damit Verstärkung nicht in ihnen steht
    z.rest1=z.art==='bleibt'?1:1-zfGl((k-1.7)/.8);if(z.rest1<=0)return true;
    g.save();g.imageSmoothingEnabled=false;
    zfSchatten(e,z,X,Y,s,ZF_LIEGT[z.art]?z.rest1*(z.art==='bleibt'?1:.6):1-Math.min(1,k*1.4));
    ZF_MALEN[z.art](e,z,X,Y,s,Math.max(0,z.art==='bleibt'?Math.min(1,k):k));g.restore();return true
  }catch(f){console.error('Zerfall: '+f.message);delete e.zf;return false}}
