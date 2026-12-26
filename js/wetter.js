// Sunseal · Wetter: Regen, Gewitter, Nebel, Schnee und Schneesturm, auf der Karte und im Kampf. Reine Optik, keine Wirkung auf Werte.
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach ortsdeko.js, vor start.js).
/* So geht es: Das Wetter hängt nur an der Schrittuhr S.clk und wechselt alle WE_LANG Schritte. Darum steht nichts im
   Spielstand, und alte Stände laufen einfach weiter. Alle Orte teilen sich dieselbe Zufallszahl: Zieht im Tal ein Gewitter
   auf, stürmt es am Pass. Neuer Ort im Freien: Zeile in WE_ORT. Festes Wetter für eine Szene: S.flags.wetter='gewitter'
   (danach löschen). WE = das Wetter, wie es gerade zu sehen ist, alle Werte 0 bis 1. Schalter: OPT.wx (wxOn). */

/* ---------- Welches Wetter ist wo? ---------- */
const WE_LANG=70;
const WE_ART={klar:{},nebel:{nebel:.9,grau:.8,dunkel:.12},regen:{regen:.7,grau:.85,dunkel:.55,wind:.45,nebel:.12},gewitter:{regen:1,grau:1,dunkel:1,wind:1,blitz:1,nebel:.14},
  schnee:{schnee:.62,grau:.55,dunkel:.12,wind:.25,nebel:.15},sturm:{schnee:1,grau:.95,dunkel:.16,wind:1,nebel:.6}};
// immer = was dort nie ganz aufhört; dann Schwellen: unter der Zahl gilt diese Art
const WE_TAL=[[.5,'klar'],[.62,'nebel'],[.84,'regen'],[1,'gewitter']];
const WE_ORT={feld:{w:WE_TAL},dorf:{w:WE_TAL},stadt:{w:WE_TAL},burg:{w:WE_TAL},gildenhof:{w:WE_TAL},bucht:{w:WE_TAL,nacht:.63},
  wald:{immer:{nebel:.24},w:[[.38,'klar'],[.62,'nebel'],[.86,'regen'],[1,'gewitter']]},garten:{immer:{nebel:.2},w:[[.42,'klar'],[.62,'nebel'],[.88,'regen'],[1,'gewitter']]},
  klamm:{w:[[.42,'klar'],[.57,'nebel'],[.8,'regen'],[1,'gewitter']]},moor:{immer:{nebel:.25},w:[[.25,'klar'],[.6,'nebel'],[.84,'regen'],[1,'gewitter']]},
  grab:{immer:{nebel:.15},w:[[.3,'klar'],[.6,'nebel'],[.84,'regen'],[1,'gewitter']]},kessel:{immer:{nebel:.15},w:[[.3,'klar'],[.62,'nebel'],[.8,'regen'],[1,'gewitter']]},
  pass:{immer:{schnee:.34,nebel:.15},w:[[.32,'klar'],[.4,'nebel'],[.72,'schnee'],[1,'sturm']]},kloster:{immer:{schnee:.22},w:[[.4,'klar'],[.5,'nebel'],[.82,'schnee'],[1,'sturm']]}};
const WE_NEBEL={wald:'#d2e2d6',garten:'#dce4d8',moor:'#c4d8cc',kessel:'#a8a4c0',grab:'#bcc8dc',pass:'#f0f6fc',kloster:'#f0f6fc'};
const WE_WERTE=['regen','schnee','nebel','grau','dunkel','wind','blitz','nass','decke'],WE={ort:null,nx:0,ny:0,t:0,naechster:0,blitzT:-1e9,stark:1,bolzen:null};for(const k of WE_WERTE)WE[k]=0;
// Der erste Abschnitt eines neuen Spiels ist immer sonnig
const weZufall=n=>n<1?0:lsRnd(n,7,1221);
function wetterArt(k,n=Math.floor((S.clk||0)/WE_LANG)){
  const o=WE_ORT[k];if(!o||S.tt||S.rb)return'klar';if(S.flags.wetter&&WE_ART[S.flags.wetter]){const f=S.flags.wetter,kalt=!!(o.immer&&o.immer.schnee);return kalt?{regen:'schnee',gewitter:'sturm'}[f]||f:{schnee:'regen',sturm:'gewitter'}[f]||f}
  if(k==='stadt'&&auAktiv())return'klar';// die brennenden Straßen behalten ihren eigenen Himmel
  let z=weZufall(n);if(k==='bucht'&&(o.nacht&&nightA()>=.3||!lichtAn()))z=o.nacht+z*(1-o.nacht);
  return o.w.find(([g])=>z<=g)[1]}
function weZiel(k){
  const z={};for(const w of WE_WERTE)z[w]=0;const kurz=k.replace(/^(tt|gs)_/,''),o=WE_ORT[kurz];if(!o||!wxOn())return z;
  const a=WE_ART[wetterArt(k)],b=o.immer||{};for(const w of WE_WERTE)z[w]=Math.max(a[w]||0,b[w]||0);
  // Pfützen bleiben noch eine Weile stehen
  const vor=WE_ART[wetterArt(k,Math.floor((S.clk||0)/WE_LANG)-1)];z.nass=z.regen?1:vor.regen&&(S.clk||0)%WE_LANG<35?.55:0;z.decke=(a.schnee||0)>.5?1:vor.schnee>.5?.6:0;return z}
const weOrt=()=>mode==='battle'&&B&&B.ort?B.ort:S.map;
// Einmal je Bild: Wetter langsam nachziehen, beim Ortswechsel sofort
function wetterTick(){
  const k=weOrt(),z=weZiel(k),dt=Math.min(FDT,100)/1000,neu=WE.ort!==k||!wxOn();if(neu){WE.ort=k;WX.p=[]}
  for(const w of WE_WERTE){const d=z[w]-WE[w],t=w==='nass'||w==='decke'?(d>0?8:16):3.5;WE[w]=neu||Math.abs(d)<.004?z[w]:WE[w]+d*Math.min(1,dt/t)}
  const v=1+WE.wind*3+(WE.schnee>.8?WE.wind*9:0);WE.nx+=dt*7*v;WE.ny+=dt*1.6;
  WX.avg=WX.avg*.97+Math.min(FDT,60)*.03;if(WX.avg>27&&WX.cap>.3){WX.cap*=.5;WX.avg=16}
  if(WE.blitz>.6){if(neu||!WE.naechster)WE.naechster=now+rnd(1800,5000);if(now>WE.naechster)wetterBlitz()}else WE.naechster=0}
function wetterBlitz(x=rnd(30,290)){
  WE.blitzT=now;WE.stark=rnd(.55,1);WE.naechster=now+rnd(6000,15000);const L=[],ast=(x,y,z,dx,d)=>{while(y<z){const a=x+dx+rnd(-7,7),b=y+rnd(5,10);L.push([x,y,a,b,d]);if(d&&Math.random()<.3)ast(a,b,Math.min(z,b+rnd(12,26)),rnd(-6,6),0);x=a;y=b}};
  ast(x,0,84,rnd(-2,2),1);WE.bolzen=L;donner(WE.stark)}
// Helligkeit des Blitzes: zweimal kurz, dann ausklingend
function wetterHell(){const t=now-WE.blitzT;if(t<0||t>520||!wxOn())return 0;return WE.stark*(t<90?1-t/140:t<150?.2:.85*(1-(t-150)/370))}

/* ---------- Bausteine ---------- */
const weLein=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
// Nebelschwaden, 256 x 128, nahtlos in beide Richtungen, in Stufen gerastert
const weTuch=new Map();
function weNebelBild(farbe){
  let c=weTuch.get(farbe);if(c)return c;let t;[c,t]=weLein(256,128);const D=t.createImageData(256,128),f=liRgb(farbe);
  const ra=(x,y,a,b,s)=>{const X=x/a,Y=y/b,i=Math.floor(X),j=Math.floor(Y),n=256/a,m=128/b;let u=X-i,v=Y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const q=(p,r)=>lsRnd((i+p)%n,(j+r)%m,s);return(q(0,0)*(1-u)+q(1,0)*u)*(1-v)+(q(0,1)*(1-u)+q(1,1)*u)*v};
  const R=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  for(let y=0;y<128;y++)for(let x=0;x<256;x++){let v=ra(x,y,64,32,1301)*.55+ra(x,y,32,16,1302)*.3+ra(x,y,16,8,1303)*.15;v=Math.max(0,Math.min(1,(v-.3)/.42));const st=Math.floor(v*6+(R[(y&3)*4+(x&3)]+.5)/16)/6,i=(y*256+x)*4;D.data[i]=f[0];D.data[i+1]=f[1];D.data[i+2]=f[2];D.data[i+3]=st*235}
  t.putImageData(D,0,0);if(weTuch.size>4)weTuch.clear();weTuch.set(farbe,c);return c}
const[weFl,weFx]=weLein(320,240);
const weMod=(a,n)=>(a%n+n)%n;
function weTeppich(t,c,x0,y0,w,h,b,hh){for(let x=-weMod(x0,b);x<w;x+=b)for(let y=-weMod(y0,hh);y<h;y+=hh)t.drawImage(c,Math.round(x),Math.round(y),b,hh)}
// Regen: Tropfen in einem Feld x0..x0+w, 0..h, alle auf einen Schlag gezeichnet. teil: 0 = ferne, 1 = nahe Tropfen
function weTropfen(P,n,x0,w,h,dx,dy,a){
  while(P.length<n)P.push({t:'r',d:Math.random(),x:Math.random()*w,y:Math.random()*h});if(P.length>n)P.length=n;
  const s=Math.min(FDT,60)/1000,sch=.12+WE.wind*.3;
  for(const teil of[0,1]){g.beginPath();for(const p of P){if((p.d>.55?1:0)!==teil)continue;const v=230+p.d*190;p.y=weMod(p.y+v*s-dy*(.8+p.d*.5),h+20);p.x=weMod(p.x+v*sch*s-dx*(.8+p.d*.5),w+20);
      const l=teil?4:3,x=Math.round(p.x+x0-10),y=Math.round(p.y-4);for(let j=0;j<3;j++)g.rect(Math.round(x-j*l*sch*1.3),y-j*l,1,l)}
    g.globalAlpha=a*(teil?.7:.42);g.fillStyle=teil?'#d4e2fa':'#a4b8dc';g.fill()}
  g.globalAlpha=1}
function weFlocken(P,n,x0,w,h,dx,dy,a){
  while(P.length<n)P.push({t:'s',d:Math.random(),x:Math.random()*w,y:Math.random()*h,ph:Math.random()*7});if(P.length>n)P.length=n;
  const s=Math.min(FDT,60)/1000,sturm=Math.max(0,WE.wind-.3)/.7*(.75+.25*Math.sin(now/1300));
  for(const teil of[0,1,2]){g.beginPath();for(const p of P){if((p.d<.4?0:p.d<.72?1:2)!==teil)continue;p.y=weMod(p.y+(10+p.d*20+sturm*34)*s-dy*(.6+p.d*.7),h+6);p.x=weMod(p.x+(Math.sin(now/900+p.ph)*8+5+sturm*(110+p.d*120))*(.5+p.d*.7)*s-dx*(.6+p.d*.7),w+10);
      const q=teil===2?2:1,x=Math.round(p.x+x0-5),y=Math.round(p.y-3);g.rect(x,y,q+Math.round(sturm*(2+teil*1.5)),q)}
    if(teil===2){g.globalAlpha=a*.4;g.fillStyle='#6a7ea4';g.translate(0,1);g.fill();g.translate(0,-1)}
    g.globalAlpha=a*[.55,.85,1][teil];g.fillStyle=teil?'#ffffff':'#e4ecf8';g.fill()}
  g.globalAlpha=1}
// Aufschlag eines Tropfens: Krönchen am Boden, Ring auf dem Wasser. k = 0 bis 1
function weSpritzer(x,y,k,nass,a){
  g.globalAlpha=a*(1-k);const q=Math.round(k*3);
  if(nass){g.strokeStyle='#e0eeff';g.lineWidth=1;g.beginPath();g.ellipse(x,y,1+k*5,.6+k*2,0,0,7);g.stroke();return}
  g.fillStyle='#dce8fc';g.fillRect(x-1-q,y-1-Math.round(Math.sin(k*3.1)*2),1,1);g.fillRect(x+1+q,y-1-Math.round(Math.sin(k*3.1)*2),1,1);if(k<.4)g.fillRect(x,y-1,1,1)}

/* ---------- Pfützen ---------- */
let wePf=null;
function wePfuetzenBilder(){
  if(wePf)return wePf;return wePf=[0,1,2,3].map(n=>{const b=20+n*4,h=10+n*1.5|0,[c,t]=weLein(b,h),D=t.createImageData(b,h),da=(x,y)=>{const u=(x-b/2+.5)/(b/2-1),v=(y-h/2+.5)/(h/2-.6);return u*u+v*v<.62+lsRausch(x+n*40,y*2,6,1311)*.5};
    for(let y=0;y<h;y++)for(let x=0;x<b;x++){if(!da(x,y))continue;const i=(y*b+x)*4,rand=!da(x,y-1),k=y/h,q=rand?[34,38,58,150]:!da(x,y+1)?[196,214,236,150]:[84+k*50|0,124+k*50|0,176+k*40|0,184];for(let j=0;j<4;j++)D.data[i+j]=q[j]}
    // heller Himmelsstreifen
    t.putImageData(D,0,0);t.fillStyle='rgba(226,238,252,.6)';t.fillRect(b*.3|0,h*.45|0,b*.25|0,1);t.fillRect(b*.55|0,(h*.45|0)+2,b*.14|0,1);return c})}
const WE_PFUETZE={',':.17,f:.13,'.':.05,F:0,s:.05,q:.16,a:.08,x:.08};
function wePfuetzen(L,key){
  if(L.pfuetzen)return L.pfuetzen;const R=MAPS[key].rows,a=L.pfuetzen=[];
  for(let y=1;y<R.length-1;y++)for(let x=1;x<R[0].length-1;x++){const c=WE_PFUETZE[R[y][x]];if(!c||lsRnd(x,y,1312)>c)continue;
    // nur, wo ringsum begehbarer Boden liegt
    if(!(R[y][x-1]in WE_PFUETZE)||!(R[y][x+1]in WE_PFUETZE))continue;a.push([x*16+8+(lsRnd(x,y,1313)-.5)*6|0,y*16+13+(lsRnd(x,y,1314)-.5)*4|0,lsRnd(x,y,1315)*4|0])}
  return a}

// Schnee bleibt liegen, wo der Boden noch keinen hat (Klosterhof)
let weSf=null;
function weSchneeflecken(ox,oy){
  weSf=weSf||[0,1,2,3,4].map(n=>{const b=22+n*5,h=11+n*2,[c,t]=weLein(b,h),D=t.createImageData(b,h),da=(x,y)=>{const u=(x-b/2+.5)/(b/2-1),v=(y-h/2+.5)/(h/2-.6);return u*u+v*v<.5+lsRausch(x+n*50,y*2,5,1351)*.62-(x+y&1)*.07};
    for(let y=0;y<h;y++)for(let x=0;x<b;x++)if(da(x,y)){const q=da(x,y+1)?lsRausch(x,y,5,1352)>.55?[255,255,255]:[238,244,251]:[176,192,216],i=(y*b+x)*4;D.data[i]=q[0];D.data[i+1]=q[1];D.data[i+2]=q[2];D.data[i+3]=235}t.putImageData(D,0,0);return c});
  const R=MAPS[S.map].rows,ok=c=>c===','||c==='f'||c==='.';
  for(let y=Math.max(1,oy>>4);y<R.length-1&&y*16<oy+H;y++)for(let x=Math.max(1,(ox>>4)-1);x<R[0].length-1&&x*16<ox+W+16;x++){const z=lsRnd(x,y,1353);if(z>.42||!ok(R[y][x])||!ok(R[y][x-1])||!ok(R[y][x+1]))continue;
    const c=weSf[lsRnd(x,y,1354)*5|0],k=Math.max(0,Math.min(1,WE.decke*1.6-z*1.4));if(!k)continue;g.globalAlpha=k*.92;g.drawImage(c,x*16+8-ox-(c.width>>1)+(z*37%7|0),y*16+9-oy-(c.height>>1)+(z*53%5|0))}
  g.globalAlpha=1}

/* ---------- Karte ---------- */
// Nach dem Boden, vor den Figuren (drawWalk in start.js)
function wetterBoden(ox,oy){
  wetterTick();if(WE.decke>.02)weSchneeflecken(ox,oy);if(WE.nass<.02&&WE.regen<.02)return;const L=landBild(S.map),R=MAPS[S.map].rows,al=1-nightA()*.5;
  g.fillStyle=`rgba(16,24,48,${.17*WE.nass})`;g.fillRect(-ox,-oy,L.w,L.h);
  const B4=wePfuetzenBilder(),k=Math.min(1,WE.nass*1.1);
  for(const[i,[x,y,n]]of wePfuetzen(L,S.map).entries()){const c=B4[n],X=x-ox-(c.width>>1),Y=y-oy-(c.height>>1);if(X<-30||Y<-14||X>W||Y>H)continue;wsPfuetze(L,i,ox,oy,k);
    if(WE.regen>.1){const t=((now+x*37+y*91)%760)/760;weSpritzer(x-ox+((x*7)%9-4),y-oy+((y*5)%3-1),t,1,.75*WE.regen)}}
  // Tropfen schlagen überall auf, sie bleiben beim Laufen an ihrem Platz
  const n=Math.round(46*WE.regen*WX.cap*W/320);
  for(let i=0;i<n;i++){const p=(now+i*131)/430,c=Math.floor(p),x=weMod(lsRnd(i,c&1023,1321)*W-ox,W)|0,y=weMod(lsRnd(i,c&1023,1322)*H-oy,H)|0,ch=(R[y+oy>>4]||'')[x+ox>>4];if(!ch)continue;weSpritzer(x,y,p-c,'w~bpë'.includes(ch),.72*WE.regen*al)}
  g.globalAlpha=1}
// Über den Figuren, unter Nacht und Licht
function drawWeather(ox,oy){
  if(!wxOn())return;let dx=ox-WX.ox,dy=oy-WX.oy;WX.ox=ox;WX.oy=oy;if(Math.abs(dx)+Math.abs(dy)>40)dx=dy=0;
  if(WE.dunkel>.01){g.fillStyle=`rgba(22,32,60,${WE.dunkel*(lichtAn()?.2:.26)})`;g.fillRect(0,0,W,H)}
  const na=nightA();
  if(WE.nebel>.02){
    if(weFl.width!==W)weFl.width=W;const c=weNebelBild(WE_NEBEL[S.map.replace(/^(tt|gs)_/,'')]||'#dfe8f0');
    weFx.globalCompositeOperation='copy';weFx.globalAlpha=1;weFx.fillStyle='rgba(0,0,0,0)';weFx.fillRect(0,0,W,H);weFx.globalCompositeOperation='source-over';weFx.imageSmoothingEnabled=true;
    weTeppich(weFx,c,ox-WE.nx,oy-WE.ny,W,H,256,128);if(LI.stufe>0||!lichtAn()){weFx.globalAlpha=.75;weTeppich(weFx,c,ox*1.25-WE.nx*1.9+90,oy*1.25+WE.ny+40,W,H,384,192)}
    // Rund um die Figur bleibt es lichter
    weFx.globalAlpha=1;weFx.globalCompositeOperation='destination-out';const x=P.px-ox+8,y=P.py-oy+4,G=weFx.createRadialGradient(x,y,14,x,y,92);G.addColorStop(0,'rgba(0,0,0,.72)');G.addColorStop(.5,'rgba(0,0,0,.5)');G.addColorStop(1,'rgba(0,0,0,0)');weFx.fillStyle=G;weFx.fillRect(0,0,W,H);
    g.globalAlpha=WE.nebel*.78;g.drawImage(weFl,0,0);g.globalAlpha=1}
  if(WE.schnee>.02)weFlocken(WX.p,Math.round((230+120*WE.schnee)*WE.schnee*WX.cap*W/320),0,W,H,dx,dy,1-na*.45);
  else if(WE.regen>.02)weTropfen(WX.p,Math.round(230*WE.regen*WX.cap*W/320),0,W,H,dx,dy,1-na*.3);else if(WX.p.length)WX.p=[]}
// Ganz zuletzt, über Nacht und Licht
function wetterLeuchten(st=.42){const h=wetterHell();if(h<=0)return;g.save();g.globalCompositeOperation='lighter';g.fillStyle=`rgba(150,176,255,${h*st})`;g.fillRect(0,0,W,H);g.restore()}

/* ---------- Kampf ---------- */
const WE_DRAUSSEN=new Set(['feld','dorf','dorfleer','dorfneu','burg','stadt','klamm','bucht','wald','garten','pass','kloster','moor','grab','kessel']);
const weKampf=ort=>wxOn()&&WE_DRAUSSEN.has(ort);
// Wolkenbank, 320 breit und nahtlos
const weBank=new Map();
function weWolken(art){
  let c=weBank.get(art);if(c)return c;let t;[c,t]=weLein(320,74);const F={regen:['#4c566c','#5e6980','#727e94','#8c97aa'],gewitter:['#1e2436','#2b334a','#3b455f','#505c78'],schnee:['#8e9cb4','#a4b0c6','#bcc7d8','#d6dee9'],nacht:['#0a0e1e','#121830','#1c2442','#28325a']}[art].map(liRgb),D=t.createImageData(320,74),B=[];
  for(let i=0;i<46;i++)B.push([lsRnd(i,1,1331)*320,lsRnd(i,2,1331)*lsRnd(i,4,1331)*52,9+lsRnd(i,3,1331)*17]);B.sort((a,b)=>a[1]-b[1]);
  for(let y=0;y<74;y++)for(let x=0;x<320;x++){let v=-1;for(const[a,b,r]of B){let d=Math.abs(x-a);if(d>160)d=320-d;const u=(x-a+480)%320-160,w=(y-b)*1.5,e=(d*d+w*w)/(r*r);if(e<1)v=.62-(w/r)*.42-(u/r)*.14+(lsRausch(x,y,5,1332)-.5)*.3}
    if(v<0&&v>-1)v=0;if(v===-1){if(y<14)v=.3;else continue}const q=F[Math.max(0,Math.min(3,Math.floor(v*3.4+((x+y)&1)*.35)))],i=(y*320+x)*4;D.data[i]=q[0];D.data[i+1]=q[1];D.data[i+2]=q[2];D.data[i+3]=255}
  t.putImageData(D,0,0);weBank.set(art,c);return c}
// Zwischen dem gemalten Himmel und allem, was davor steht (drawBG). offen = das Bild hat einen freien Himmel
function wetterHimmel(ort,offen){
  if(!weKampf(ort)||WE.grau<.02)return;const a=WE.grau,st=WE.blitz>.5,nacht=!!B.night,R=pcRand(),G=g.createLinearGradient(0,0,0,offen?96:80),f=nacht?['12,16,34','30,38,66']:st?['38,46,70','104,116,142']:WE.schnee>.1?['150,164,188','214,224,236']:['98,110,134','168,178,192'];
  G.addColorStop(0,`rgba(${f[0]},${a*(offen?.94:.5)})`);G.addColorStop(1,`rgba(${f[1]},${offen?a*.8:0})`);g.fillStyle=G;g.fillRect(0,0,W,offen?96:80);
  if(offen&&(WE.regen>.05||WE.schnee>.3)){const c=weWolken(nacht?'nacht':st?'gewitter':WE.schnee>.1?'schnee':'regen'),x=Math.round(weMod(WE.nx*1.4,320));g.globalAlpha=a*.96;for(let q=x-640;q<W+R;q+=320)if(q+320>-R)g.drawImage(c,q,-6);g.globalAlpha=1}
  const h=wetterHell();if(h>0){g.save();g.globalCompositeOperation='lighter';g.fillStyle=`rgba(120,146,230,${h*.3})`;g.fillRect(0,0,W,96);
    if(offen&&WE.bolzen){for(const[w,c,k]of[[5,'#5a78e0',.35],[2.4,'#a8c0ff',.7],[1.6,'#ffffff',1]]){g.strokeStyle=c;g.lineWidth=w;g.globalAlpha=Math.min(1,h*1.8)*k;g.beginPath();for(const[a,b,d,e,dick]of WE.bolzen){if(!dick&&w>3)continue;g.moveTo(a,b);g.lineTo(d,e)}g.stroke()}}g.restore()}}
// Trübe Luft, nasser Boden, ferner Regen: hinter den Figuren
function weSchwaden(ort,von,mitte,bis,a,v){
  if(a<.02)return;const w=KG_W;if(weFl.width!==w)weFl.width=w;const t=weFx,c=weNebelBild(WE_NEBEL[ort]||'#dfe8f0'),G=t.createLinearGradient(0,von,0,bis);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop((mitte-von)/(bis-von),'#000');G.addColorStop(1,bis>=180?'#000':'rgba(0,0,0,0)');
  t.globalAlpha=1;t.globalCompositeOperation='copy';t.fillStyle='rgba(0,0,0,0)';t.fillRect(0,0,w,240);t.globalCompositeOperation='source-over';t.imageSmoothingEnabled=true;weTeppich(t,c,-WE.nx*v,-von+30,w,180,320,110);t.globalCompositeOperation='destination-in';t.fillStyle=G;t.fillRect(0,0,w,240);
  g.globalAlpha=a*(B.night?.5:1);g.drawImage(weFl,0,0,w,180,-KG_R,0,w,180);g.globalAlpha=1}
function wetterHinten(ort){
  if(!weKampf(ort))return;const k=1-(B.dimV||0)*.85;
  if(WE.dunkel>.02){g.fillStyle=`rgba(20,30,58,${WE.dunkel*.3*k})`;g.fillRect(0,0,W,180)}
  if(WE.nass>.05){const c=wePfuetzenBilder(),s=ort.length*13;for(let i=0;i<8;i++){const u=i*.698+lsRnd(i,s,1341)*.5,v=.35+.6*lsRnd(i,s,1342),x=165+Math.cos(u)*122*v,y=138+Math.sin(u)*31*v,q=.8+(y-100)/60,b=c[i%4],w=b.width*q*1.3,h=b.height*q*.72;g.globalAlpha=.85*WE.nass*k;g.drawImage(b,Math.round(x-w/2),Math.round(y-h/2),Math.round(w),Math.round(h));if(WE.regen>.1)weSpritzer(Math.round(x+w*.12),Math.round(y),((now+i*217)%700)/700,1,.8*WE.regen*k)}
    const n=Math.round(38*WE.regen*WX.cap*KG_W/320);for(let i=0;i<n;i++){const p=(now+i*131)/430,q=Math.floor(p)&1023;weSpritzer(-KG_R+lsRnd(i,q,1343)*KG_W|0,100+lsRnd(i,q,1344)*78|0,p-Math.floor(p),0,.75*WE.regen*k)}g.globalAlpha=1}
  weSchwaden(ort,50,92,142,WE.nebel*.85*k,1.3);
  B.wx=B.wx||[[],[]];weNieder(0,.55*k)}
function weNieder(i,a){const w=KG_W;g.save();g.beginPath();g.rect(-KG_R,0,w,180);g.clip();if(WE.schnee>.02)weFlocken(B.wx[i],Math.round((i?150:110)*WE.schnee*WX.cap*w/320),-KG_R,w,180,0,0,a);else if(WE.regen>.02)weTropfen(B.wx[i],Math.round((i?90:100)*WE.regen*WX.cap*w/320),-KG_R,w,180,0,0,a);else if(B.wx[i].length)B.wx[i]=[];g.restore()}
// Vor den Figuren, aber hinter Zaubern und Zahlen
function wetterVorn(ort){
  if(!weKampf(ort)||!B.wx)return;const k=1-(B.dimV||0)*.85;weSchwaden(ort,128,178,184,WE.nebel*.5*k,2.1);weNieder(1,.9*k);wetterLeuchten(.24*k)}

/* ---------- Donner ---------- */
function donner(st){
  if(!AC||!NZ||AC.state!=='running'||muted||!OPT.sfx||!OPT.amb||mode!=='walk'&&mode!=='battle')return;
  try{const v=(VOL[OPT.sfx]||0)*(.12+.3*st),t=AC.currentTime+.15+(1-st)*3.2,s=AC.createBufferSource(),f=AC.createBiquadFilter(),a=AC.createGain();s.buffer=NZ;s.loop=true;f.type='lowpass';f.frequency.setValueAtTime(st>.85?900:320,t);f.frequency.exponentialRampToValueAtTime(70,t+2.4);
    a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(v,t+.06);a.gain.linearRampToValueAtTime(v*.35,t+.5);a.gain.linearRampToValueAtTime(v*.7,t+.8);a.gain.linearRampToValueAtTime(v*.25,t+1.5);a.gain.exponentialRampToValueAtTime(.0001,t+3.4);s.connect(f).connect(a).connect(AC.destination);s.start(t);s.stop(t+3.5)}catch(e){}}
