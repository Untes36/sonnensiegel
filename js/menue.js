// Sunseal · Spielmenü mit Symbolen und Gruppe, Fensterrand je Fraktion, scharfe Schrift über dem Spielbild
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach finalhoehle.js, vor start.js).

/* ---------- Scharfe Schrift: eigene Leinwand in voller Bildschirmauflösung ---------- */
// Das Spielbild hat nur 320x240 Punkte. Schrift darin wird beim Vergrößern unscharf, deshalb liegen
// Schadenszahlen und Namen auf einer zweiten Leinwand darüber. Gezeichnet wird in Spielkoordinaten.
const ZC=document.createElement('canvas'),Z=ZC.getContext('2d');
ZC.id='zahl';ZC.setAttribute('aria-hidden','true');cv.after(ZC);
let zVoll=false,zNeu=true;
if(typeof ResizeObserver==='function')new ResizeObserver(()=>{zNeu=true}).observe(cv);
addEventListener('resize',()=>{zNeu=true});
function zMass(){
  zNeu=false;const r=Math.min(4,window.devicePixelRatio||1),w=Math.max(PC.breit,Math.round(cv.clientWidth*r)),h=Math.max(H,Math.round(cv.clientHeight*r));
  if(ZC.width!==w||ZC.height!==h){ZC.width=w;ZC.height=h}
}
function zStart(){
  if(zNeu)zMass();
  if(zVoll){Z.setTransform(1,0,0,1,0,0);Z.clearRect(0,0,ZC.width,ZC.height);zVoll=false}
  const f=ZC.width/PC.breit;Z.setTransform(f,0,0,ZC.height/H,pcRand()*f,0);Z.globalAlpha=1;
}
// Beim Abblenden und beim Übergang in den Kampf verschwindet die Schrift mit dem Bild
function zEnde(){
  const a=SW?1:fade;if(!zVoll||a<=0)return;
  Z.save();Z.globalCompositeOperation='destination-out';Z.globalAlpha=Math.min(1,a);Z.fillRect(-60,0,PC.breit+120,H);Z.restore();
}
const zFont=px=>`800 ${px}px Nunito,system-ui,sans-serif`,zTitel=px=>`bold ${px}px "Pixelify Sans",monospace`;
// Ziffern für den Schaden, eigens gezeichnet (6x8 Punkte), damit 2, 5 und 8 sich klar unterscheiden
const ZIFF={
 0:['.####.','##..##','##..##','##..##','##..##','##..##','##..##','.####.'],
 1:['..##..','.###..','####..','..##..','..##..','..##..','..##..','######'],
 2:['.####.','##..##','....##','...##.','..##..','.##...','##....','######'],
 3:['.####.','##..##','....##','..###.','....##','....##','##..##','.####.'],
 4:['...##.','..###.','.####.','##.##.','##.##.','######','...##.','...##.'],
 5:['######','##....','##....','#####.','....##','....##','##..##','.####.'],
 6:['.####.','##..##','##....','#####.','##..##','##..##','##..##','.####.'],
 7:['######','....##','....##','...##.','..##..','..##..','.##...','.##...'],
 8:['.####.','##..##','##..##','.####.','##..##','##..##','##..##','.####.'],
 9:['.####.','##..##','##..##','##..##','.#####','....##','##..##','.####.'],
 '+':['......','..##..','..##..','######','######','..##..','..##..','......'],
 '-':['......','......','......','######','######','......','......','......']};
const zZahl=t=>/^[+-]?\d+$/.test(t);
// Zahl in Gerätepunkten zeichnen: jede Zelle gleich groß, x/y = Mitte unten in Spielkoordinaten
function zZiffer(c,x,y,px,col){
  const G=ZIFF[c],f=ZC.width/PC.breit,q=Math.max(1,Math.round(px*f/8)),x0=Math.round((x+pcRand())*f-q*3),y0=Math.round(y*f-q*8),o=Math.max(2,Math.round(q*.9));
  zVoll=true;Z.save();Z.setTransform(1,0,0,1,0,0);
  for(const lauf of [0,1]){Z.fillStyle=lauf?col:'#0a0614';
    for(let j=0;j<8;j++)for(let i=0;i<6;i++)if(G[j][i]==='#'){if(lauf)Z.fillRect(x0+i*q,y0+j*q,q,q);else Z.fillRect(x0+i*q-o,y0+j*q-o,q+2*o,q+2*o+Math.round(q*.4))}}
  Z.restore();
}
const zBreite=(t,px)=>zZahl(t)?t.length*px*7/8:(Z.font=zFont(px),Z.measureText(t).width);
function zText(t,x,y,px,col,o={}){
  zVoll=true;Z.font=(o.titel?zTitel:zFont)(px);Z.textAlign=o.al||'center';Z.textBaseline=o.bl||'alphabetic';Z.lineJoin='round';
  if(o.rand!==0){Z.strokeStyle=o.rc||'#0a0614';Z.lineWidth=o.rand||Math.max(2.4,px*.26);Z.strokeText(t,x,y+.7);Z.strokeText(t,x,y)}
  Z.fillStyle=col;Z.fillText(t,x,y);
}
// Flugbahn: kurz hoch, fallen, einmal nachfedern, langsam steigen
const zBahn=k=>k<.18?-k/.18*16:k<.36?-16+(k-.18)/.18*12:k<.46?-4-Math.sin((k-.36)/.1*Math.PI)*4:-4-(k-.46)*8;
const ZDAUER=1250;
// Neue Schrift rückt nach oben, wenn dort gerade schon etwas steht
function zPlatz(f){
  f.w=zBreite(f.txt,f.px);
  f.x=Math.max(f.w/2+4,Math.min(W-f.w/2-4,f.x));
  for(let i=0;i<4;i++){
    const o=B.fx.find(o=>o!==f&&o.w&&T0()-o.t<ZDAUER*.7&&Math.abs(o.x-f.x)<(o.w+f.w)/2+1&&Math.abs(o.y-f.y)<Math.max(o.px,f.px)*.82);
    if(!o)break;f.y=o.y-Math.max(o.px,f.px)*.86;
  }
  f.y=Math.max(f.px+(f.big?26:16),f.y);
}
function zahlenZeichnen(){
  B.fx=B.fx.filter(f=>now-f.t<ZDAUER);
  for(const f of B.fx){
    const k=Math.max(0,(now-f.t)/ZDAUER);
    Z.globalAlpha=k>.8?Math.max(0,1-(k-.8)/.2):1;
    if(zZahl(f.txt)){// Ziffern springen kurz nacheinander, stehen danach auf einer Linie
      const cw=f.px*7/8;
      for(let j=0;j<f.txt.length;j++){const kk=Math.max(0,(now-f.t-j*35)/ZDAUER);zZiffer(f.txt[j],f.x+(j-(f.txt.length-1)/2)*cw,f.y+zBahn(kk),f.px*(kk<.1?1+(.1-kk)*3:1),f.col)}
    }else zText(f.txt,f.x,f.y+zBahn(k)*.6,f.px,f.col);
    if(f.big&&k<.6)zText(tr('KRITISCH'),Math.max(26,Math.min(W-26,f.x)),f.y+zBahn(k)-f.px*1.12,9,'#ffe07a');
  }
  Z.globalAlpha=1;
}

/* ---------- Fensterrand je Fraktion, Titelbild-Kennung ---------- */
let RAHMEN='';
function rahmenTick(){
  const t=mode==='title'?'titel':'',b=S&&!t?bundVon(S)||'neutral':'orden',k=b+t;
  if(k===RAHMEN)return;RAHMEN=k;document.body.dataset.bund=b;document.body.classList.toggle('titel',!!t);
}

/* ---------- Symbole im Spielmenü (12x12, eigens gezeichnet) ---------- */
const MI_F={k:'#0b1136',w:'#fbf6e6',y:'#ffd866',g:'#e0a63a',G:'#96651c',b:'#7cc4ff',B:'#2f6fd0',r:'#f0606a',R:'#a02a40',n:'#b87a44',N:'#6e4422',s:'#ccd4ea',S:'#7a86ac',v:'#c0a0ff',V:'#7a4ec8',e:'#8ae08a',E:'#3a8a4a',p:'#f4e2b4'};
const MI={
 'Ziele':['..kk........','.kykkkkk....','.kykrrrkkk..','.kykrrrrrrk.','.kykrrrrrk..','.kykrrrrrrk.','.kykRRrrrrk.','.kykkkRRRk..','.kyk..kkk...','.kyk........','.kGk........','.kkk........'],
 'Karte':['............','.kkk....kkk.','kpppkkkkpppk','kpeppbbpprpk','keeppbbprprk','kpeeppbpprpk','kppepbbpprpk','kpppGbbpppGk','kpGpGpbGpGpk','kpppkkkkpppk','.kkk....kkk.','............'],
 'Status':['............','.kkk...kkk..','krrrk.krrrk.','krwwrkrrrrrk','krwrrrrrrrrk','krrrrrrrrrRk','.krrrrrrrRk.','..krrrrrRk..','...krrrRk...','....krRk....','.....kk.....','............'],
 'Aufstellung':['..kkk..kkk..','.knnnkkyyyk.','.kpppkkpppk.','.kpppkkpppk.','..kkkkkkkk..','.kbbbkkrrrk.','kbbbbbkrrrrk','kbBbBbkrRrRk','kbBbBbkrRrRk','.kbbbkkrrrk.','.kNkNkkNkNk.','.kkkkkkkkkk.'],
 'Ausrüstung':['.........kkk','........kwsk','.......kwssk','......kwssk.','.....kwssk..','.kk.kwssk...','.kgkwssk....','..kggsk.....','..kGggk.....','.kNkkGgk....','kNk..kkk....','.k..........'],
 'Gegenstände':['....kkkk....','....knnk....','....kwsk....','....kwsk....','...kwbbsk...','..kwbbbbsk..','.kwrrrrrrsk.','.kwrwrrrrsk.','.kwrrrrrRsk.','.kwrrrrRRsk.','..kssssssk..','...kkkkkk...'],
 'Erinnerungen':['...kkkkkk...','..kg....gk..','.kg......gk.','.kg......gk.','..kg....gk..','...kkggkk...','..kgyyyygk..','.kgyvvvvygk.','.kgyvwvVygk.','.kgyvvVVygk.','..kGyyyyGk..','...kkkkkk...'],
 'Tagebuch':['.kkkkkkkkk..','kNnnnnnnnnk.','kNnyyyyynnk.','kNnnnnnnnnk.','kNnnyyynnnk.','kNnnnnnnnnk.','kNnnnnnnnnk.','kNnnnnnnnnk.','kNkkkkkkkkk.','kNpppppppppk','kNNNNNNNNNk.','.kkkkkkkkk..'],
 'Monsterbuch':['.k........k.','kVk......kVk','kVVkkkkkkVVk','kVVvvvvvvVVk','.kvvvvvvvvk.','.kvyyvvyyvk.','.kvvyvvyvvk.','.kvvvvvvvvk.','.kvkwkkwkvk.','..kvwvvwvk..','...kvvvvk...','....kkkk....'],
 'Erfolge':['..kkkkkkkk..','.kkyyyyygkk.','kykywyyygkgk','kykywyyygkgk','.kkywyyygkk.','..kyyyyygk..','...kyyygk...','....kggk....','.....gg.....','....kggk....','...kGGGGk...','...kkkkkk...'],
 'Reisen':['...kkkkkk...','..kssssssk..','.kswwrrwwsk.','kswwwrrwwwsk','kswwwrrwwwsk','kswwrrrrwwsk','kswwBBBBwwsk','kswwwBBwwwsk','kswwwBBwwwsk','.kswwBBwwsk.','..kssssssk..','...kkkkkk...'],
 'Speichern':['kkkkkkkkkkk.','kBbssssSbBkk','kBbsskkSbbBk','kBbsskkSbbBk','kBbssssSbbBk','kBbbbbbbbbBk','kBbwwwwwwbBk','kBbwSSSSwbBk','kBbwwwwwwbBk','kBbwSSSSwbBk','kBbwwwwwwbBk','kkkkkkkkkkkk'],
 'Laden':['.....kk.....','....keek....','...keeeek...','..keeeeeek..','..kkkeekkk..','....keek....','kkkkkeekkkkk','knnnkeeknnnk','knnnkkkknnnk','kNnnnnnnnnNk','kNNNNNNNNNNk','kkkkkkkkkkkk'],
 'Einstellungen':['....kkkk....','.kkkksskkkk.','.ksskssksSk.','.kssssssssk.','kkkssSSsskkk','ksssSkkSsssk','ksssSkkSsSSk','kkkssSSsSkkk','.kssssssSSk.','.ksSkssksSk.','.kkkksSkkkk.','....kkkk....'],
 // Reiter im Technik-Menü: Schwert, Herz mit Kreuz, Schild
 art_angriff:['.........kkk','........kwsk','.......kwssk','......kwssk.','.....kwssk..','.kk.kwssk...','.kgkwssk....','..kggsk.....','..kGggk.....','.kNkkGgk....','kNk..kkk....','.k..........'],
 art_heilung:['............','.kkk...kkk..','keeek.keeek.','keeeekeeeeek','keeewwweeeEk','kewwwwwwweEk','kewwwwwwweEk','.keewwweeEk.','..keeeeeEk..','...keeeEk...','....keEk....','.....kk.....'],
 art_hilfe:['.kkkkkkkkkk.','kyyyyyyyyyyk','kybbbbyBBBgk','kybbbbyBBBgk','kybbbyyyBBgk','kyyyyyyyyygk','kyBBByyybbgk','kgBBBBybbbgk','.kgBBBybbgk.','..kgBBybgk..','...kggggk...','....kkkk....'],
 'Schließen':['............','.kkk....kkk.','.krrk..krrk.','.kkrrkkrrkk.','..kkrrrrkk..','...kkrrkk...','...kkrrkk...','..kkrrrrkk..','.kkrrkkrrkk.','.kRRk..kRRk.','.kkk....kkk.','............']
};
const MI_URL={};
function miURL(k){
  if(MI_URL[k])return MI_URL[k];const G=MI[k];if(!G)return'';
  const c=document.createElement('canvas');c.width=c.height=12;const x=c.getContext('2d');
  G.forEach((z,j)=>{for(let i=0;i<z.length;i++){const f=MI_F[z[i]];if(f){x.fillStyle=f;x.fillRect(i,j,1,1)}}});
  return MI_URL[k]=c.toDataURL();
}

/* ---------- Spielmenü: links Ziel, Gruppe und Siegel, rechts die Punkte ---------- */
function gruppenBox(){
  const d=document.createElement('div');d.className='box gmp'+(S.party.length>3?'':' frei');
  const bal=(k,v,m)=>{const q=Math.max(0,Math.min(1,v/m));return`<span class="gb ${k}${k==='lp'?q<.25?' lo':q<.5?' md':'':''}"><i style="width:${Math.round(q*100)}%"></i></span>`};
  const kampf=S.party.slice(0,FIGHTERS),rest=S.party.slice(FIGHTERS);
  d.innerHTML=kampf.map(m=>{const s=stats(m);return`<div class="gm${m.hp<=0?' ko':''}"><canvas width="64" height="60"></canvas><div class="gn"><b>${esc(m.n)}</b>${m.id==='kael'?'':vtHerzen(m.id)}<em>${esc(gT('Stufe '+m.lv))}</em></div>`+
    `<div class="gw"><small>${esc(gT('LP'))}</small>${bal('lp',m.hp,s.mhp)}<span>${m.hp}/${s.mhp}</span></div><div class="gw"><small>${esc(gT('MP'))}</small>${bal('mp',m.mp,s.mmp)}<span>${m.mp}/${s.mmp}</span></div></div>`}).join('')+
    (rest.length?`<div class="gr">${rest.map(m=>`<canvas width="64" height="60" title="${esc(m.n)}"></canvas>`).join('')}</div>`:'');
  const L=[...kampf,...rest];d.querySelectorAll('canvas').forEach((c,i)=>drawPortrait(c,{o:lookOf(L[i])},0,'neutral'));
  return d;
}
function menueRahmen(){
  const d=document.createElement('div');d.className='gmenu';UI.appendChild(d);
  const l=document.createElement('div');l.className='gml';d.appendChild(l);
  for(const x of [kapBox(),goalBox(),gruppenBox(),sealBox()])if(x)l.appendChild(x);
  return d;
}
