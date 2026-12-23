/* ---------- Lagerfeuer und andere Feuer auf der Karte ----------
   feuerZeichnen(e,sx,sy) malt jede Figur mit fire:1 (Aufruf in js/start.js).
   Drei Arten: Lagerfeuer mit Steinring und Holz, Feuerschale (id 'signal', 'domfeuer'), brennendes Treibgut (id 'ttbrand…').
   Die Flamme wird einmal in FEU_N Bildern berechnet und danach nur noch kopiert. */
const FEU_N=16,FEU_W=20,FEU_H=28;
const FEU_FARBE=['#a8281a','#e8501c','#ff8a2a','#ffc048','#fff0a8'];
let feuBilder=null;
function feuFlammen(){
  if(feuBilder)return feuBilder;
  // Zungen: Mitte, halbe Breite, Höhe, Tempo (ganze Zahl, damit die Schleife schließt), Versatz
  const zungen=[[10,5.4,22,1,0],[6.2,3.4,14,2,1.7],[13.8,3.4,15,2,4.1],[9,2.8,18,3,2.6]];
  return feuBilder=Array.from({length:FEU_N},(_,n)=>{
    const c=document.createElement('canvas');c.width=FEU_W;c.height=FEU_H;const t=c.getContext('2d'),a=n/FEU_N*Math.PI*2;
    for(let y=0;y<FEU_H;y++)for(let x=0;x<FEU_W;x++){
      let k=0;const auf=FEU_H-1-y;
      for(const[mx,b,h0,v,p]of zungen){
        const h=auf/(h0*(1+.13*Math.sin(a*v+p)));if(h>=1)continue;
        const mitte=mx+Math.sin(a*v+p-h*4.5)*2.3*h,breit=b*Math.pow(1-h,.75)*(h<.18?.72+h*1.55:1);
        k=Math.max(k,(1-Math.abs(x+.5-mitte)/breit)*(1-h*.62));
      }
      if(k<=.02)continue;
      t.fillStyle=FEU_FARBE[k>.68?4:k>.48?3:k>.29?2:k>.13?1:0];t.fillRect(x,y,1,1);
    }
    // abgerissene Flammenspitzen steigen auf und vergehen
    for(const[x0,p]of[[8,0],[12,.5]]){const q=(n/FEU_N+p)%1,x=Math.round(x0+Math.sin(q*6+p*9)*1.5),y=Math.round(8-q*7);
      t.fillStyle=FEU_FARBE[q<.45?2:q<.75?1:0];if(q<.45)t.fillRect(x,y,2,2);else if(q<.9)t.fillRect(x,y,1,2)}
    return c})
}
let feuSchein=null;
function feuGlut(){
  if(feuSchein)return feuSchein;
  const c=document.createElement('canvas');c.width=96;c.height=64;const t=c.getContext('2d');t.scale(1,64/96);
  const G=t.createRadialGradient(48,48,2,48,48,48);G.addColorStop(0,'rgba(255,170,70,.55)');G.addColorStop(.35,'rgba(255,130,50,.24)');G.addColorStop(1,'rgba(255,110,40,0)');
  t.fillStyle=G;t.fillRect(0,0,96,96);return feuSchein=c}
const feuRund={};
// Steinring und Holz: Rückseite (hinter der Flamme) und Vorderseite (davor)
function feuRing(vorn,schnee){
  const key=(vorn?'v':'h')+(schnee?'s':'');if(feuRund[key])return feuRund[key];
  const c=document.createElement('canvas');c.width=24;c.height=18;const t=c.getContext('2d'),R=(x,y,w,h,f)=>{t.fillStyle=f;t.fillRect(x,y,w,h)};
  const stein=(x,y,w,h,f)=>{R(x+1,y,w-2,h,'#1a1020');R(x,y+1,w,h-2,'#1a1020');R(x+1,y+1,w-2,h-2,f[1]);R(x+1,y+1,w-2,1,schnee?'#f0f6fc':f[0]);R(x+1,y+h-2,w-2,1,f[2]);if(schnee)R(x+2,y+2,w-4,1,'#c8d8e8')};
  const A=['#a8a4b0','#7e7a8a','#565264'],B=['#b8a898','#8c7e72','#5e5248'];
  if(!vorn){
    R(3,6,18,8,'#1a1020');R(4,6,16,8,'#2c1c1a');R(5,7,14,6,'#4a2018');// Aschebett
    stein(3,3,6,5,B);stein(8,2,6,5,A);stein(13,2,5,5,B);stein(17,4,5,5,A);stein(0,6,5,5,A);
  }else{
    // gekreuzte Scheite, unten hell verglüht
    const scheit=(x0,y0,x1,y1)=>{const n=Math.abs(x1-x0),z=[];for(let i=0;i<=n;i++)z.push([Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n)]);
      for(const[x,y]of z)R(x-1,y-1,3,5,'#1a1020');z.forEach(([x,y],i)=>{const glut=i>n*.6;R(x,y,1,1,glut?'#ff9a3a':'#a8703c');R(x,y+1,1,1,glut?'#d8481c':'#7a4a26');R(x,y+2,1,1,glut?'#7a2418':'#4e2e1a')});
      R(x0-1,y0,2,3,'#d8a868');R(x0-1,y0+1,1,1,'#8a5a2a')};
    scheit(4,8,14,11);scheit(19,7,9,11);
    stein(19,8,5,5,B);stein(0,9,5,5,B);stein(3,12,6,5,A);stein(9,13,6,5,B);stein(15,12,6,5,A);
    // Feuerschein auf den Innenkanten
    if(!schnee){R(4,13,4,1,'#e0a070');R(10,14,4,1,'#f0b080');R(16,13,4,1,'#e0a070')}
  }
  return feuRund[key]=c}
function feuerZeichnen(e,sx,sy){
  if(sx<-56||sx>W+56||sy<-44||sy>H+48)return;
  const R=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(sx+x,sy+y,w,h)},p=(e.x*7+e.y*13)%FEU_N;
  const schale=e.id==='signal'||e.id==='domfeuer',wrack=/^ttbrand/.test(e.id),fuss=schale?9:14;
  const bild=feuFlammen()[(Math.floor(now/75)+p)%FEU_N];
  g.save();
  // warmer Schein auf dem Boden, flackert leicht
  g.globalAlpha=.62+.09*Math.sin(now/130+p)+.06*Math.sin(now/57+p*2);g.drawImage(feuGlut(),sx-40,sy-22);
  // Rauch
  for(let i=0;i<4;i++){const k=(now/3600+i/4+p*.13)%1,r=1.5+k*3.5;g.globalAlpha=.2*Math.sin(k*Math.PI);g.fillStyle='#b8b0b8';
    g.beginPath();g.arc(Math.round(sx+8+Math.sin(k*5+i*2)*3+k*5),Math.round(sy-8-k*26),r,0,7);g.fill()}
  g.globalAlpha=1;
  if(schale){R(1,7,14,4,'#1a1020');R(2,8,12,2,'#4a2018')}
  else if(wrack){R(0,11,16,5,'#1a1020');R(1,12,14,3,'#4a2c1a');R(3,12,9,1,'#d8481c')}
  else g.drawImage(feuRing(false,S.map==='pass'),sx-4,sy);
  g.drawImage(bild,sx-2,sy+fuss-FEU_H);
  if(schale){R(1,9,14,4,'#1a1020');R(2,10,12,2,'#7a7a88');R(2,10,12,1,'#d8a070');R(4,12,8,3,'#1a1020');R(5,12,6,2,'#4a4a56');R(6,14,4,2,'#1a1020')}
  else if(!wrack)g.drawImage(feuRing(true,S.map==='pass'),sx-4,sy);
  // Funken
  for(let i=0;i<6;i++){const k=(now/(1500+i*170)+i*.31+p*.07)%1;g.globalAlpha=Math.min(1,1.6*(1-k));g.fillStyle=k<.4?'#fff0a8':k<.7?'#ffb040':'#e8501c';
    g.fillRect(Math.round(sx+8+Math.sin(k*7+i*1.9)*(2+k*7)),Math.round(sy+4-k*(26+i*3)),1,1)}
  g.restore();
}
