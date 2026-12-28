// Sunseal · Abspann: Nach jedem Ende zeigen kurze Bilder, was aus den Begleitern, dem Königreich und den Dörfern wird.
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach neufiguren.js, vor start.js).
// Die Bilder sind kleine, selbst gezeichnete Szenen: Himmel, Landschaft, ein paar Requisiten und die Figuren des Spiels.

/* ---------- Szenen zeichnen ---------- */
const ABS_W=320,ABS_H=150,ABS_BODEN=118;
const ABS_HIMMEL={
 tag:['#7ab0e8','#cfe6f8','#5a9a4a','#3e7a36'],
 morgen:['#e89a7a','#f8dca8','#6a9a52','#4a7a3e'],
 abend:['#3a2a5a','#e8885a','#4a5a3a','#2e3a26'],
 nacht:['#06081a','#1c2244','#1e2a24','#121a16'],
 winter:['#8aa0c0','#dfe8f0','#e8eef4','#b8c4d0']
};
function absHimmel(x,ton,t){
  const H=ABS_HIMMEL[ton]||ABS_HIMMEL.tag,gr=x.createLinearGradient(0,0,0,ABS_BODEN);gr.addColorStop(0,H[0]);gr.addColorStop(1,H[1]);
  x.fillStyle=gr;x.fillRect(0,0,ABS_W,ABS_BODEN);
  if(ton==='nacht')for(let i=0;i<40;i++){const a=.4+.6*Math.abs(Math.sin(t/900+i*1.7));x.globalAlpha=a;x.fillStyle='#ffffff';x.fillRect((i*73)%ABS_W,(i*37)%80,1,1)}
  x.globalAlpha=1;
  if(ton==='tag'||ton==='winter'){x.fillStyle='rgba(255,255,255,.85)';for(const[cx,cy,w]of[[60,24,34],[210,16,44],[290,34,26]]){const o=(t/120)%ABS_W;const X=((cx+o)%(ABS_W+60))-30;x.fillRect(X,cy,w,5);x.fillRect(X+5,cy-4,w-12,4)}}
  if(ton==='abend'||ton==='morgen'){x.fillStyle=ton==='abend'?'#ffb070':'#fff0b0';x.beginPath();x.arc(250,ABS_BODEN-6,16,0,7);x.fill()}
}
function absBoden(x,ton,t){
  const H=ABS_HIMMEL[ton]||ABS_HIMMEL.tag;
  x.fillStyle=H[2];x.fillRect(0,ABS_BODEN,ABS_W,ABS_H-ABS_BODEN);
  x.fillStyle=H[3];for(let i=0;i<ABS_W;i+=7)x.fillRect(i+(i*13)%5,ABS_BODEN+3+(i*7)%20,2,1);
  x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,ABS_BODEN,ABS_W,2);
}
// Hintergründe (weit weg)
const ABS_BG={
 berge(x,ton){x.fillStyle=ton==='nacht'?'#1a2038':'#6a7a9a';for(const[a,b,h]of[[-20,90,60],[60,170,74],[150,260,56],[230,350,70]]){x.beginPath();x.moveTo(a,ABS_BODEN);x.lineTo((a+b)/2,ABS_BODEN-h);x.lineTo(b,ABS_BODEN);x.fill()}
   x.fillStyle=ton==='nacht'?'#3a4060':'#eef2f8';for(const[a,b,h]of[[60,170,74],[230,350,70]]){const m=(a+b)/2;x.beginPath();x.moveTo(m-14,ABS_BODEN-h+16);x.lineTo(m,ABS_BODEN-h);x.lineTo(m+14,ABS_BODEN-h+16);x.fill()}},
 huegel(x,ton){x.fillStyle=ton==='nacht'?'#18241c':'#4e8a44';for(const[cx,r]of[[40,70],[180,90],[300,60]]){x.beginPath();x.ellipse(cx,ABS_BODEN+10,r,34,0,Math.PI,0);x.fill()}},
 meer(x,ton,t){x.fillStyle=ton==='nacht'?'#0c1a30':'#3a7ab8';x.fillRect(0,ABS_BODEN-16,ABS_W,16);x.fillStyle='#bfe0ff';for(let i=0;i<14;i++){x.fillRect((i*29+t/60)%ABS_W,ABS_BODEN-12+(i%3)*4,6,1)}},
 wald(x,ton){x.fillStyle=ton==='nacht'?'#0e1a14':'#2e5a32';for(let i=0;i<22;i++){const X=i*16-4,h=20+(i*7)%14;x.beginPath();x.moveTo(X,ABS_BODEN);x.lineTo(X+8,ABS_BODEN-h);x.lineTo(X+16,ABS_BODEN);x.fill()}}
};
// Requisiten: (Zeichenfläche, x, Uhrzeit, Ton)
const ABS_P={
 burg(x,X){const c='#c8c0b0',d='#8a8478';x.fillStyle=c;x.fillRect(X,ABS_BODEN-46,70,46);x.fillRect(X-8,ABS_BODEN-64,18,64);x.fillRect(X+60,ABS_BODEN-64,18,64);x.fillRect(X+26,ABS_BODEN-74,18,74);
   x.fillStyle=d;for(const tx of[X-8,X+60,X+26])for(let i=0;i<18;i+=6)x.fillRect(tx+i,(tx===X+26?ABS_BODEN-78:ABS_BODEN-68),4,4);
   x.fillStyle='#3a2a1a';x.fillRect(X+28,ABS_BODEN-20,14,20);x.fillStyle='#e0a92c';for(const tx of[X+1,X+69,X+35]){x.fillRect(tx,(tx===X+35?ABS_BODEN-92:ABS_BODEN-82),1,14);x.fillRect(tx+1,(tx===X+35?ABS_BODEN-92:ABS_BODEN-82),8,5)}},
 haus(x,X,t,ton,o={}){const w=o.w||34,wall=o.wand||'#d8c8a0',roof=o.dach||'#a8402c';x.fillStyle=wall;x.fillRect(X,ABS_BODEN-24,w,24);x.fillStyle=roof;x.beginPath();x.moveTo(X-4,ABS_BODEN-24);x.lineTo(X+w/2,ABS_BODEN-40);x.lineTo(X+w+4,ABS_BODEN-24);x.fill();
   x.fillStyle='#4a2e1a';x.fillRect(X+w/2-4,ABS_BODEN-14,8,14);const lit=ton==='nacht'||ton==='abend';x.fillStyle=lit?'#ffd060':'#5a7aa0';x.fillRect(X+4,ABS_BODEN-19,6,5);x.fillRect(X+w-10,ABS_BODEN-19,6,5);
   if(o.name){x.fillStyle='#3a2a1a';x.fillRect(X+w/2-7,ABS_BODEN-23,14,5);x.fillStyle='#e8d8b0';x.fillRect(X+w/2-5,ABS_BODEN-21,10,1)}
   if(lit&&o.rauch!==0){x.fillStyle='rgba(200,200,210,.4)';for(let i=0;i<3;i++){const k=((t/900)+i/3)%1;x.fillRect(X+w-8+Math.sin(k*6)*3,ABS_BODEN-44-k*20,3,3)}}},
 ruine(x,X){x.fillStyle='#6a6460';x.fillRect(X,ABS_BODEN-16,30,16);x.fillRect(X,ABS_BODEN-28,8,12);x.fillRect(X+22,ABS_BODEN-22,8,6);x.fillStyle='#2a2420';x.fillRect(X+10,ABS_BODEN-12,8,12)},
 glocke(x,X,t){x.fillStyle='#8a6a4a';x.fillRect(X,ABS_BODEN-60,4,60);x.fillRect(X+26,ABS_BODEN-60,4,60);x.fillRect(X-4,ABS_BODEN-64,38,6);x.fillStyle='#6a3a24';x.beginPath();x.moveTo(X-6,ABS_BODEN-64);x.lineTo(X+15,ABS_BODEN-78);x.lineTo(X+36,ABS_BODEN-64);x.fill();
   const sw=Math.sin(t/500)*3;x.fillStyle='#e0b040';x.beginPath();x.moveTo(X+15+sw,ABS_BODEN-58);x.lineTo(X+7+sw,ABS_BODEN-40);x.lineTo(X+23+sw,ABS_BODEN-40);x.fill();x.fillStyle='#fff0a0';x.fillRect(X+11+sw,ABS_BODEN-52,2,8)},
 graeber(x,X,t,ton,o={}){const n=o.n||4;for(let i=0;i<n;i++){const gx=X+i*16;x.fillStyle='#8a8a90';x.fillRect(gx,ABS_BODEN-14,10,14);x.fillRect(gx+1,ABS_BODEN-16,8,2);x.fillStyle='#5a5a62';
   if(o.namen!==0){x.fillRect(gx+2,ABS_BODEN-11,6,1);x.fillRect(gx+3,ABS_BODEN-8,4,1)}if(o.blumen){x.fillStyle=i%2?'#f0e8ff':'#e8c860';x.fillRect(gx+3,ABS_BODEN-2,2,2)}}},
 huegelgrab(x,X){x.fillStyle='#4a6a3e';x.beginPath();x.ellipse(X+30,ABS_BODEN,32,18,0,Math.PI,0);x.fill();x.fillStyle='#3a3430';x.fillRect(X+24,ABS_BODEN-12,12,12);x.fillStyle='#8a8a90';x.fillRect(X+22,ABS_BODEN-14,16,3)},
 baum(x,X,t,ton,o={}){x.fillStyle='#5a3a22';x.fillRect(X+10,ABS_BODEN-26,6,26);x.fillStyle=o.kahl?'#6a5a4a':'#3e7a36';if(!o.kahl){x.beginPath();x.arc(X+13,ABS_BODEN-36,18,0,7);x.fill();x.fillStyle='#4e8a44';x.beginPath();x.arc(X+8,ABS_BODEN-40,9,0,7);x.fill()}
   else{x.fillRect(X+4,ABS_BODEN-40,2,16);x.fillRect(X+20,ABS_BODEN-38,2,14)}
   if(o.aepfel)for(const[a,b]of[[4,-34],[16,-42],[22,-30],[10,-26],[0,-40]]){x.fillStyle='#d03a2a';x.fillRect(X+a,ABS_BODEN+b,3,3);x.fillStyle='#ff8a7a';x.fillRect(X+a,ABS_BODEN+b,1,1)}},
 feuer(x,X,t){x.fillStyle='#5a3a22';x.fillRect(X-8,ABS_BODEN-3,16,3);const f=Math.sin(t/90)*2;x.fillStyle='#ff6a2a';x.beginPath();x.moveTo(X-6,ABS_BODEN-3);x.lineTo(X+f,ABS_BODEN-18);x.lineTo(X+6,ABS_BODEN-3);x.fill();
   x.fillStyle='#ffd060';x.beginPath();x.moveTo(X-3,ABS_BODEN-3);x.lineTo(X-f*.5,ABS_BODEN-11);x.lineTo(X+3,ABS_BODEN-3);x.fill();x.fillStyle='rgba(255,180,80,.18)';x.beginPath();x.arc(X,ABS_BODEN-8,26,0,7);x.fill()},
 denkmal(x,X){x.fillStyle='#8a8478';x.fillRect(X,ABS_BODEN-16,24,16);x.fillStyle='#e0a92c';x.fillRect(X+8,ABS_BODEN-44,8,28);x.fillRect(X+5,ABS_BODEN-36,14,6);x.fillRect(X+9,ABS_BODEN-50,6,6);x.fillStyle='#fff0a0';x.fillRect(X+9,ABS_BODEN-48,2,2);x.fillRect(X+18,ABS_BODEN-58,2,24)},
 wagen(x,X){x.fillStyle='#8a5a32';x.fillRect(X,ABS_BODEN-20,40,10);x.fillStyle='#f0e8d8';x.beginPath();x.ellipse(X+20,ABS_BODEN-20,20,14,0,Math.PI,0);x.fill();x.fillStyle='#e0a92c';x.fillRect(X+17,ABS_BODEN-30,6,6);
   x.fillStyle='#3a2a1a';for(const w of[X+8,X+32]){x.beginPath();x.arc(w,ABS_BODEN-6,6,0,7);x.fill()}},
 kloster(x,X,t){x.fillStyle='#b8b0c0';x.fillRect(X,ABS_BODEN-34,60,34);x.fillRect(X+22,ABS_BODEN-58,16,24);x.fillStyle='#6a5a7a';x.beginPath();x.moveTo(X+18,ABS_BODEN-58);x.lineTo(X+30,ABS_BODEN-72);x.lineTo(X+42,ABS_BODEN-58);x.fill();
   x.fillStyle='#ffd060';x.globalAlpha=.7+.3*Math.sin(t/160);x.fillRect(X+27,ABS_BODEN-50,6,9);x.globalAlpha=1;x.fillStyle='#4a3a5a';x.fillRect(X+8,ABS_BODEN-22,8,10);x.fillRect(X+44,ABS_BODEN-22,8,10)},
 kerze(x,X,t){x.fillStyle='#f0e8d8';x.fillRect(X,ABS_BODEN-10,4,10);const f=Math.sin(t/120);x.fillStyle='#ffd060';x.fillRect(X+1+Math.round(f*.6),ABS_BODEN-15,2,4);x.fillStyle='rgba(255,210,100,.2)';x.beginPath();x.arc(X+2,ABS_BODEN-12,12,0,7);x.fill()},
 wegweiser(x,X){x.fillStyle='#6a4a2a';x.fillRect(X,ABS_BODEN-34,3,34);x.fillStyle='#8a6a3a';x.fillRect(X-12,ABS_BODEN-32,16,6);x.fillRect(X,ABS_BODEN-24,16,6);x.fillStyle='#3a2a1a';x.fillRect(X-10,ABS_BODEN-30,10,1);x.fillRect(X+3,ABS_BODEN-22,10,1)},
 thron(x,X){x.fillStyle='#6a1a2a';x.fillRect(X,ABS_BODEN-50,34,50);x.fillStyle='#e0a92c';x.fillRect(X-2,ABS_BODEN-54,38,4);x.fillRect(X+14,ABS_BODEN-62,6,8);x.fillStyle='#8a2a3a';x.fillRect(X+6,ABS_BODEN-30,22,30)},
 siegel(x,X,t,ton,o={}){const y=ABS_BODEN-70,p=.5+.5*Math.sin(t/300);x.fillStyle=o.kalt?`rgba(200,230,255,${.25+.2*p})`:`rgba(255,214,110,${.25+.2*p})`;x.beginPath();x.arc(X,y,16,0,7);x.fill();
   x.fillStyle=o.kalt?'#cfe8ff':'#e8b030';x.beginPath();x.arc(X,y,8,0,7);x.fill();x.fillStyle='#ffffff';x.fillRect(X-2,y-2,3,3);if(o.bruch){x.strokeStyle='#3a2004';x.beginPath();x.moveTo(X,y-8);x.lineTo(X-2,y);x.lineTo(X+3,y+8);x.stroke()}},
 mond(x,X,t,ton,o={}){x.fillStyle='#f0ecff';x.beginPath();x.arc(X,24,10,0,7);x.fill();if(o.schwarz){x.fillStyle='#06030c';x.beginPath();x.arc(X+2,24,9,0,7);x.fill()}},
 blumen(x,X){for(let i=0;i<8;i++){const fx=X+i*7,fy=ABS_BODEN+4+(i%3)*4;x.fillStyle='#3e7a36';x.fillRect(fx+1,fy,1,4);x.fillStyle=i%2?'#f0ecff':'#d8d0ff';x.fillRect(fx,fy-1,3,2)}},
 wurzeln(x,X){x.strokeStyle='#6a4a2a';x.lineWidth=2;x.beginPath();x.ellipse(X,ABS_BODEN-50,14,14,0,0,7);x.stroke();x.lineWidth=1;x.fillStyle='#4e8a44';for(let i=0;i<6;i++){const a=i/6*7;x.fillRect(X+Math.cos(a)*14,ABS_BODEN-50+Math.sin(a)*14,2,2)}},
 schatten(x,X,t){for(let i=0;i<5;i++){const a=.25+.15*Math.sin(t/400+i);x.globalAlpha=a;x.fillStyle='#2a2244';const sx=X+i*14,sy=ABS_BODEN-30+Math.sin(t/600+i)*2;x.fillRect(sx,sy,8,30);x.fillRect(sx+1,sy-6,6,6);x.fillStyle='#e8e0ff';x.fillRect(sx+2,sy-4,1,1);x.fillRect(sx+5,sy-4,1,1)}x.globalAlpha=1},
 boot(x,X,t){const b=Math.sin(t/500)*1.5;x.fillStyle='#8a5a32';x.beginPath();x.moveTo(X,ABS_BODEN-16+b);x.lineTo(X+40,ABS_BODEN-16+b);x.lineTo(X+32,ABS_BODEN-8+b);x.lineTo(X+8,ABS_BODEN-8+b);x.fill();x.fillStyle='#f0e8d8';x.fillRect(X+19,ABS_BODEN-42+b,2,26);x.beginPath();x.moveTo(X+21,ABS_BODEN-42+b);x.lineTo(X+36,ABS_BODEN-20+b);x.lineTo(X+21,ABS_BODEN-20+b);x.fill()}
};
// Figuren: Aussehen aus der Gruppe, falls vorhanden, sonst Grundausrüstung
function absLook(id){
  const m=S.party.find(x=>x.id===id)||(id==='lyra'&&S.lyraM)||(id==='brann'&&S.brannM)||(id==='cassian'&&S.cassianM)||(BASE[id]&&mkMember(id));
  if(m){const o=lookOf(m);if(id==='kael')o.seal=!!S.seal;return o}
  return LK[id]||null;
}
function absZeichnen(c,sz,t){
  const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,ABS_W,ABS_H);
  const ton=sz.ton||'tag';absHimmel(x,ton,t);
  for(const b of sz.bg||[])ABS_BG[b]&&ABS_BG[b](x,ton,t);
  absBoden(x,ton,t);
  for(const p of sz.p||[]){const[k,X,o]=p;ABS_P[k]&&ABS_P[k](x,X,t,ton,o||{})}
  for(const f of sz.f||[]){const[id,X,pose,flip,s,o]=f;let lk=absLook(id);if(!lk)continue;const sc=s||2;if(o&&o.ohneWaffe)lk={...lk,w:null};
    const br=pose==='idle'&&Math.floor(t/700+X)%2?1:0;
    try{fig({...lk,pose:pose||'idle',fr:Math.floor(t/400)%2,sw:Math.floor(t/600)%2,eye:(t+X*97)%3400<120?'blink':'open'},X,ABS_BODEN-32*sc+br+2,sc,{ctx:x,hd:1,flip:!!flip,alpha:o&&o.geist?.5+.15*Math.sin(t/500):null})}catch(e){}}
  if(ton==='nacht'){x.fillStyle='rgba(10,10,40,.25)';x.fillRect(0,0,ABS_W,ABS_H)}
}

/* ---------- Eine Tafel des Abspanns ---------- */
function absTafel(sz,kopf){
  return new Promise(res=>{
    const text=gT(sz.t),titel=gT(sz.n||'');
    const d=el('panel abspann',`<div class="abk">${esc(gT(kopf))}</div><canvas width="${ABS_W}" height="${ABS_H}"></canvas><h3>${esc(titel)}</h3><p class="nt"></p><p class="hint">${weiterText()}</p>`);
    const c=d.querySelector('canvas'),p=d.querySelector('p.nt');let i=0,fertig=false,lauf=true;
    const male=()=>{if(!lauf)return;absZeichnen(c,sz,performance.now());requestAnimationFrame(male)};male();
    const tick=setInterval(()=>{i+=2;p.textContent=text.slice(0,i);if(i>=text.length)ende()},24);
    function ende(){clearInterval(tick);p.textContent=text;fertig=true}
    const h={on(a){if(a!=='ok'&&a!=='cancel')return;if(!fertig){ende();return}lauf=false;stack.splice(stack.indexOf(h),1);d.remove();sfx('blip');res()}};
    d.addEventListener('click',()=>h.on('ok'));stack.push(h);
  });
}

/* ---------- Was aus wem wird, je nach Ende ---------- */
function absTafeln(art){
  const f=S.flags,T=[],in_=id=>has(id),lyraWeg=art==='licht';
  const kz=art==='licht'?'kael':'kael';
  // Königreich
  T.push({licht:{n:'Das Königreich',ton:'tag',p:[['burg',120],['wagen',30],['wagen',230]],f:[['severus',200,'victory',1]],t:'König Severus füllte die Grenzlande mit seinen Siedlern. Der Sonnenorden war nie mächtiger. In Aurenhall läuten die Glocken jeden Morgen für Kael {den Reinen|die Reine}.'},
   wahrheit:{n:'Das Königreich',ton:'abend',p:[['burg',120]],t:'In Aurenhall blieb alles beim Alten. Der Orden zog weiter, Dorf um Dorf. Nur in seinen Liedern fehlt ein Name: Kaels.'},
   urteil:{n:'Das Königreich',ton:'morgen',p:[['thron',30],['burg',100],['wagen',262]],f:[['severus',215,'idle',1]],t:'König Severus floh noch in derselben Nacht aus Aurenhall. Die Krone nahm er mit. Die Kriegskasse war ihm zu schwer. Sie gehört jetzt Weidenau.'},
   wandel:{n:'Das Königreich',ton:'tag',p:[['burg',120],['siegel',60,{kalt:1}]],t:'König Severus floh über das Meer, und der Orden zerbrach an den neuen Siegeln. In der Kathedrale von Aurenhall liest man jetzt jeden Sonntag die Namen der Toten vor. Es dauert den ganzen Tag.'}}[art]);
  // Dörfer
  T.push({licht:{n:'Weidenau',ton:'tag',p:[['haus',20,{dach:'#e0a92c',wand:'#f0e8d8'}],['denkmal',148],['haus',240,{dach:'#e0a92c',wand:'#f0e8d8'}]],f:[['siedler',56,'idle'],['siedlerin',196,'idle',1]],t:'Dreihundert Siedler zogen nach Weidenau. Auf dem Dorfplatz steht ein goldenes Standbild. Keiner fragt, wer vorher hier gewohnt hat.'},
   wahrheit:{n:'Die Dörfer',ton:'abend',bg:['huegel'],p:[['ruine',30],['haus',140,{w:28}],['ruine',240]],f:[['fluechtling',190,'idle',1]],t:'In Weidenau blieb manches Haus leer. Kein Siedler wollte darin schlafen. Dann kamen die ersten Flüchtlinge aus den Bergen zurück, leise und bei Nacht. Kael hatte ihnen den Weg gezeigt.'},
   urteil:{n:'Weidenau',ton:'morgen',bg:['huegel'],p:[['haus',20],['glocke',140],['haus',230]],f:[['mila',80,'victory'],['tomek',200,'idle',1]],t:'Die Überlebenden kehrten heim. Im neuen Glockenturm hängt eine Glocke, gegossen aus eingeschmolzenen Siegeln. Sie läutet für jeden, der nicht heimkam.'},
   wandel:{n:'Weidenau',ton:'tag',bg:['huegel'],p:[['haus',14],['haus',64,{dach:'#e0a92c',wand:'#f0e8d8'}],['graeber',170,{n:7,blumen:1}]],f:[['bauer',104,'idle'],['siedler',236,'idle',1]],t:'Alte Bewohner und Siedler bauten Haus neben Haus. Am Dorfrand liegen Gräber. Jedes hat einen Namen.'}}[art]);
  // Lyra
  if(lyraWeg)T.push({n:'Lyra',ton:'nacht',p:[['kloster',130],['kerze',100]],t:'Im Kloster Morgenstein brennt jeden Abend eine Kerze. Niemand sagt, wer sie anzündet.'});
  else T.push({wahrheit:{n:'Lyra',ton:'abend',bg:['berge'],p:[['feuer',160]],f:[['lyra',100,'cast'],['mila',190,'idle',1,1.5],['hanne',220,'idle',1,1.5]],t:'Lyra brachte die Kinder über die Berge. Abends lehrt sie sie lesen. Kael hackt das Holz und hört zu.'},
   urteil:{n:'Lyra',ton:'morgen',bg:['berge'],p:[['kloster',150]],f:[['lyra',90,'idle'],['hanne',60,'victory',0,1.5]],t:'Lyra heilt wieder im Kloster Morgenstein. Mila will Heilerin werden, Tomek Schmied. Hanne will alles werden.'},
   wandel:{n:'Lyra',ton:'tag',bg:['huegel'],p:[['wegweiser',220],['graeber',30,{n:3}]],f:[['lyra',130,'cast']],t:'Lyra zog von Dorf zu Dorf und schrieb die Namen der Toten auf. Jeden einzelnen. Das Buch ist inzwischen dicker als das Landbuch des Ordens.'}}[art]);
  // Brann
  T.push({licht:{n:'Brann',ton:'abend',bg:['meer'],p:[['haus',190,{w:44,name:1}]],f:[['brann',120,'victory']],t:'Brann kaufte sich vom Sold ein Gasthaus an der Küste. Über der Theke hängt kein Siegel. Er trinkt dort jeden Abend auf jemanden, dessen Namen er nie sagt.'},
   wahrheit:{n:'Brann',ton:'nacht',p:[['haus',150,{w:44}]],f:[['brann',110,'idle']],t:'Brann sah man zuletzt in einer Schenke im Süden. Er zahlte für jeden, der aus Weidenau kam. Er sagte, das sei kein Sold. Das sei Schuld.'},
   urteil:{n:'Brann',ton:'morgen',bg:['huegel'],p:[['ruine',20],['haus',170,{name:1}]],f:[['brann',120,'idle']],t:'Brann ritt nach Kessel. Dort steht wieder ein Haus. Über der Tür steht ein Name: Mira.'},
   wandel:{n:'Brann',ton:'tag',bg:['huegel'],p:[['haus',170,{name:1}],['graeber',40,{n:3}]],f:[['brann',120,'idle']],t:'Brann baute in Kessel ein Haus und hob Gräber aus, bis es 212 waren. Eines für jeden Namen. Er sagt, es fehlen nur noch elf Steine.'}}[art]);
  // Cassian
  if(in_('cassian')||f.cassian){const treu=f.cassianTreue===2;
    if(art==='licht')T.push({n:'Cassian',ton:'tag',p:[['burg',180]],f:[['cassian',100,'victory']],t:'Cassian wurde zum Ritter geschlagen. Er trägt sein Siegel mit Stolz und hat nie einen Riss darin gesehen. Er hat auch nie danach gesucht.'});
    else if(treu)T.push({n:'Cassian',ton:'morgen',bg:['huegel'],p:[['haus',190]],f:[['cassian',110,'idle'],['tomek',150,'idle',1,1.5]],t:'Cassian trägt keinen Rang mehr, nur seinen Namen. Er bewacht jetzt Kinder statt Mauern und sagt, das sei schwerer.'});
    else T.push({n:'Cassian',ton:'nacht',p:[['burg',140]],f:[['cassian',80,'idle']],t:'Cassian blieb in der Garde. Man sagt, er nimmt nachts sein Siegel ab und sieht lange aus dem Fenster nach Süden.'});
  }
  // Tarek
  if(in_('tarek')||f.tarekMit){
    T.push({licht:null,
     urteil:{n:'Tarek',ton:'tag',bg:['huegel'],p:[['baum',150,{aepfel:1}],['ruine',40]],f:[['tarek',110,'idle']],t:'Tarek pflanzte in Kessel einen Apfelbaum neben den Brunnen. Er sagt, es sei der falsche Baum. Die Äpfel schmecken trotzdem.'},
     wandel:{n:'Tarek',ton:'tag',p:[['siegel',200,{kalt:1}]],f:[['tarek',70,'cast'],['ritter',140,'idle',1],['koenigsritter',230,'idle',1]],t:'Tarek trägt kein neues Siegel. Er lehrt die, die eines tragen. Seine erste Lektion: Sieh zuerst hin. Dann urteile.'},
     wahrheit:{n:'Tarek',ton:'abend',bg:['berge'],p:[['baum',170,{aepfel:1}]],f:[['tarek',80,'idle'],['kael',140,'idle',1]],t:'Tarek kam mit in die Berge. Er und Kael streiten bis heute darüber, wer damals vom Apfelbaum gefallen ist.'}}[art]);
  }else if(art==='licht'&&tarekGetroffen()&&tarekAusgang('licht')==='gejagt')T.push({n:'Tarek',ton:'winter',bg:['wald'],p:[['wegweiser',160]],t:'An jedem Wegweiser in den Grenzlanden hängt ein Steckbrief. Der Mann darauf hat silbernes Haar. Gefunden haben die Ritter bisher nur Apfelkerne.'});
  else if(art==='licht'&&tarekGetroffen())T.push({n:'Tarek',ton:'winter',bg:['wald'],p:[['baum',150,{kahl:1}]],t:'Im Frühjahr fing der Orden einen Siegelbrecher mit silbernem Haar. Kael war dabei. {Er|Sie} sah nur einen Schatten, der etwas von einem Apfelbaum murmelte.'});
  else if(f.tarekFort)T.push({n:'Tarek',ton:'nacht',p:[['wegweiser',160]],f:[['tarek',100,'idle'],['kind',140,'idle',1,1.5]],t:'Von Tarek gibt es nur noch Geschichten. An Kreuzungen erzählen Kinder von einem Mann mit silbernem Haar, der sie nachts über die Grenze bringt.'});
  // Nox
  if(in_('wolf'))T.push(art==='licht'?{n:'Nox',ton:'nacht',bg:['wald'],p:[['mond',240]],f:[['wolf',140,'idle']],t:'Nox lief in der Nacht nach Weidenau fort und kam nie zurück. Manchmal heult es im Wald, wenn Kael vorbeireitet.'}
    :{n:'Nox',ton:'abend',p:[['feuer',180],['haus',30]],f:[['wolf',100,'idle'],['hanne',150,'idle',1,1.5]],t:'Nox wurde grau an Kaels Seite. Er knurrt bei jedem echten Schatten. Kinder dürfen auf ihm reiten, wenn er gute Laune hat.'});
  // Serana, Sigrun, Morla, Ivette
  if(in_('serana'))T.push({n:'Serana',ton:'nacht',p:[['burg',150]],f:[['serana',100,'victory']],t:art==='licht'?'Serana verschwand mit Kaels halber Belohnung. Sie hinterließ einen Zettel: „Ehrlich verdient.“':'Serana stiehlt nur noch von Ordensleuten. Behauptet sie. Die Kinder in Weidenau haben auf einmal sehr gute Schuhe.'});
  if(in_('sigrun'))T.push({n:'Sigrun',ton:'winter',bg:['berge'],p:[['feuer',160]],f:[['sigrun',110,'idle']],t:art==='licht'?'Sigrun nahm ihren Sold und ging nach Norden. Sie zündet dort jeden Winter ein Feuer an. Für Weidenau, sagt sie.':'Sigrun nahm ihren Sold nie an. Sie zündet jeden Winter ein Feuer für die, die nicht mehr da sind. Kael sitzt jetzt mit daran.'});
  if(in_('morla'))T.push({n:'Morla',ton:'abend',bg:['wald'],p:[['haus',170,{dach:'#4a6a3a',wand:'#8a7a6a'}],['feuer',140]],f:[['morla',100,'cast']],t:art==='licht'?'Morla ist verschwunden. Vor ihrer Höhle in der Klamm steht ein umgestoßener Kessel. Kael träumt jede Nacht davon.':'Morlas Kessel ist nie leer. Wer an ihre Tür klopft, bekommt Haferbrei. Wer einen Orden trägt, bekommt ihn kalt.'});
  if(in_('ivette'))T.push({n:'Ivette',ton:'morgen',p:[['kloster',150]],f:[['ivette',100,'cast']],t:art==='licht'?'Ivette wurde Hohepriesterin. Sie segnet die Siegel der Neuen. Manchmal zögert sie dabei und weiß nicht, warum.':'Ivette zog durch die Grenzlande und heilte jeden, der darum bat. Sie fragte nie, ob jemand ein Siegel trug.'});
  // Nyra und die Letzte Dämmerung
  if(f.nyra)T.push({n:'Schwester Nyra',ton:'nacht',bg:['huegel'],p:[['ruine',140],['mond',260,{schwarz:art==='licht'}]],f:[['nyra',100,'cast']],t:art==='licht'?'Die Letzte Dämmerung verschwand aus den Grenzlanden. Nur in Kessel liegt noch schwarzes Glas, und niemand hebt es auf.':f.livia===1?'Nyra hört der Nacht noch immer zu. Sie sagt, sie sei stiller geworden. Fast friedlich.':'Nyra hört der Nacht noch immer zu. Manchmal, sagt sie, singt die Nacht zurück.'});
  // Magnus
  if(f.magnus&&art!=='licht'){const w=f.magnusW;
    T.push({n:'Magnus',ton:w===3?'nacht':'abend',bg:['huegel'],p:[['haus',190,{rauch:0}]],f:w===3?[]:[['magnus',120,w===1?'kneel':'idle',0,2,{ohneWaffe:1}]],t:art==='wandel'?(w===1?'Magnus trägt das zweite neue Siegel. Jeden Herbst kommt er nach Weidenau und repariert die Zäune. Er sieht jetzt, wer dahinter wohnt.':w===2?'Mit dem zweiten neuen Siegel stand Magnus ein Jahr lang auf dem Dorfplatz von Weidenau und hörte zu. Als niemand mehr etwas zu sagen hatte, ging er.':'Magnus nahm das zweite neue Siegel und ging. Kael hat nie gefragt, wen er darin sieht.'):w===1?'Magnus legte sein Amt nieder. Jeden Herbst kommt er nach Weidenau und repariert die Zäune. Er spricht mit niemandem.':w===2?'Magnus stand ein Jahr lang auf dem Dorfplatz von Weidenau und hörte zu. Als niemand mehr etwas zu sagen hatte, ging er.':'Was aus Magnus wurde, weiß niemand. Kael hat nie gefragt.'});
  }else if(art==='licht')T.push({n:'Magnus',ton:'tag',p:[['burg',160]],f:[['magnus',100,'victory']],t:'Feldherr Magnus führte den nächsten Feldzug an. Er nennt Kael seinen Stolz. Er hat nie wieder von Livia gesprochen.'});
  // Aurelian
  if(art==='urteil'||art==='wandel')T.push(aurelTafel(art));
  // Livia
  if(art==='licht')T.push({n:'Die Mondlose',ton:'winter',bg:['huegel'],p:[['huegelgrab',130]],t:'Im Winter erschlug Kael die Herrin der echten Schatten. Sie summte ein Lied, bis zuletzt. Über Grab sieben fällt seitdem Schnee, den keiner wegfegt.'});
  else if(f.livia===1)T.push({n:'Livia',ton:'nacht',bg:['huegel'],p:[['huegelgrab',130],['blumen',110],['mond',260]],f:[['livia',190,'idle',1,2,{geist:1}]],t:'Auf Grab sieben steht jetzt nur noch ein Name: Livia. Jeden Morgen liegen dort frische Mondblumen. Kael sagt, {er|sie} bringe sie nicht. Wer dann?'});
  else if(f.livia===2)T.push({n:'Die Mondlose',ton:'nacht',bg:['huegel'],p:[['huegelgrab',130],['mond',260,{schwarz:1}]],t:'Die echten Schatten kamen nie wieder. Aber in klaren Nächten summt der Wind über den Hügelgräbern ein Lied, und Kael kann nicht schlafen.'});
  else if(art==='wahrheit'&&(f.wiegenlied||f.livGrab))T.push({n:'Die Mondlose',ton:'nacht',bg:['berge','wald'],p:[['schatten',40],['mond',260,{schwarz:1}]],t:'Sie kam nie in die Berge. Aber manchmal steht nachts eine Frau aus Schatten am Waldrand und hört zu, wenn Kael summt.'});
  // Kael zum Schluss
  T.push({licht:{n:'Kael',ton:'tag',p:[['burg',200],['siegel',60]],f:[[kz,110,'victory']],t:'Man nennt {ihn|sie} Kael {den Reinen|die Reine}. {Er|Sie} schläft jede Nacht tief und fest. Das Siegel sorgt dafür.'},
   wahrheit:{n:'Kael',ton:'abend',bg:['berge'],p:[['graeber',170,{n:5,blumen:1}]],f:[[kz,110,'kneel',0,2,{ohneWaffe:1}]],t:'Kael pflegt in den Bergen Gräber und schnitzt Kindern Holzvögel. {Er|Sie} trägt kein Siegel mehr. Die Narbe darunter juckt bei Regen.'},
   urteil:{n:'Kael',ton:'morgen',bg:['huegel'],p:[['glocke',190],['siegel',50,{bruch:1}]],f:[[kz,110,'idle',0,2,{ohneWaffe:1}]],t:'Kael legte das Siegel ab und stellte sich denen, die es geschmiedet hatten. Jeden Morgen läutet {er|sie} die Glocke in Weidenau. Einmal für jeden Namen.'},
   wandel:{n:'Kael',ton:'nacht',p:[['haus',190],['siegel',50,{kalt:1}]],f:[[kz,110,'idle']],t:'Kael trägt das kalte Siegel offen auf der Brust. Nachts liegt {er|sie} wach und sagt leise Namen auf. {Er|Sie} sagt, das sei gerecht.'}}[art]);
  return f.zuSpaet?absZuSpaet(T.filter(Boolean)):T.filter(Boolean);
}
// Ende „Das Licht“, aber Kael hat Aurelian besiegt und das Siegel verloren: Dann passen die Tafeln über Kael {den Reinen|die Reine} nicht
function absZuSpaet(T){
  const neu={
   'Das Königreich':{t:'König Severus füllte die Grenzlande mit seinen Siedlern. Kaels Name verschwand aus den Liedern des Ordens.'},
   Weidenau:{p:[['haus',20,{dach:'#e0a92c',wand:'#f0e8d8'}],['graeber',140,{n:4}],['haus',240,{dach:'#e0a92c',wand:'#f0e8d8'}]],t:'Dreihundert Siedler zogen nach Weidenau. Am Dorfrand gräbt jemand jeden Morgen in der Erde. Die Kinder sollen nicht fragen, wonach.'},
   Cassian:{ton:'abend',f:[['cassian',100,'idle']],t:'Cassian sah zu, wie Kaels Siegel zersprang. Sein eigenes trägt er weiter. Einmal im Jahr schickt er Blumen nach Weidenau, ohne Absender.'},
   Nox:{ton:'abend',bg:['huegel'],p:[['graeber',190,{n:3}]],t:'Nox war in der Nacht nach Weidenau fortgelaufen. Als Kael kein Siegel mehr trug, kam er zurück. Er legte sich neben das erste Grab und schlief ein.'},
   Serana:{f:[['serana',100,'idle']],t:'Serana ließ an einem der Gräber einen Beutel Gold liegen. Es war das erste Mal, dass sie irgendwo etwas daließ.'},
   Ivette:{f:[['ivette',100,'kneel']],t:'Ivette sollte Hohepriesterin werden. Sie ging stattdessen nach Morgenstein und fragte, ob sie auch eine Kerze anzünden darf.'},
   Kael:{ton:'abend',bg:['huegel'],p:[['graeber',170,{n:5,blumen:1}]],f:[['kael',110,'kneel',0,2,{ohneWaffe:1}]],t:'Auf jedem Grab in Weidenau steht jetzt ein Name. Auf den drei kleinsten Steinen stehen Mila, Tomek und Hanne. Davor liegt ein Holzvogel.'}};
  return T.filter(t=>!['Tarek','Magnus','Die Mondlose'].includes(t.n)).map(t=>neu[t.n]?{...t,...neu[t.n]}:t);
}
async function abspann(art){
  if(!art||!S)return;
  const tafeln=absTafeln(art);if(!tafeln.length)return;
  const kopf='Was aus ihnen wurde';
  for(const t of tafeln)await absTafel(t,kopf);
}
// Vor der Endkarte jedes Endes läuft der Abspann
{const alt=endCard;endCard=async function(title,text,foot,id){try{await abspann(id)}catch(e){console.warn('Abspann',e)}return alt(title,text,foot,id)}}

/* ---------- Englisch ---------- */
Object.assign(I18N_D,{
 "Was aus ihnen wurde":"What became of them","Das Königreich":"The Kingdom","Die Dörfer":"The Villages","Schwester Nyra":"Sister Nyra",
 "Wiegenlied der Nacht!":"Lullaby of the Night!","Hände der Vergessenen!":"Hands of the Forgotten!","Schwarzer Mond!":"Black Moon!",
 "König Severus füllte die Grenzlande mit seinen Siedlern. Der Sonnenorden war nie mächtiger. In Aurenhall läuten die Glocken jeden Morgen für Kael {den Reinen|die Reine}.":"King Severus filled the borderlands with his settlers. The Sun Order was never mightier. Every morning the bells of Aurenhall ring for Kael the Pure.",
 "In Aurenhall blieb alles beim Alten. Der Orden zog weiter, Dorf um Dorf. Nur in seinen Liedern fehlt ein Name: Kaels.":"In Aurenhall nothing changed. The Order moved on, village after village. Only one name is missing from its songs: Kael's.",
 "Ohne Siegel fand König Severus keinen Ritter mehr, der für ihn Dörfer leerte. Er behielt seine Krone. Seine Kriegskasse bekam Weidenau.":"Without the seals, King Severus found no knight left to empty villages for him. He kept his crown. Weidenau got his war chest.",
 "Der Orden zerbrach an den neuen Siegeln. In der Kathedrale von Aurenhall liest man jetzt jeden Sonntag die Namen der Toten vor. Es dauert den ganzen Tag.":"The Order broke apart on the new seals. Every Sunday the cathedral of Aurenhall now reads out the names of the dead. It takes all day.",
 "Dreihundert Siedler zogen nach Weidenau. Auf dem Dorfplatz steht ein goldenes Standbild. Keiner fragt, wer vorher hier gewohnt hat.":"Three hundred settlers moved to Weidenau. A golden statue stands on the village square. Nobody asks who lived here before.",
 "In Weidenau blieb manches Haus leer. Kein Siedler wollte darin schlafen. Dann kamen die ersten Flüchtlinge aus den Bergen zurück, leise und bei Nacht. Kael hatte ihnen den Weg gezeigt.":"Some of the houses in Weidenau stayed empty. No settler wanted to sleep in them. Then the first refugees came back from the mountains, quietly and by night. Kael had shown them the way.",
 "Die Überlebenden kehrten heim. Im neuen Glockenturm hängt eine Glocke, gegossen aus eingeschmolzenen Siegeln. Sie läutet für jeden, der nicht heimkam.":"The survivors came home. In the new bell tower hangs a bell cast from melted seals. It rings for everyone who never came home.",
 "Alte Bewohner und Siedler bauten Haus neben Haus. Am Dorfrand liegen Gräber. Jedes hat einen Namen.":"Old villagers and settlers built house beside house. At the edge of the village lie graves. Every one has a name.",
 "Im Kloster Morgenstein brennt jeden Abend eine Kerze. Niemand sagt, wer sie anzündet.":"Every evening a candle burns at Morgenstein Monastery. Nobody says who lights it.",
 "Lyra brachte die Kinder über die Berge. Abends lehrt sie sie lesen. Kael hackt das Holz und hört zu.":"Lyra took the children across the mountains. In the evenings she teaches them to read. Kael chops the wood and listens.",
 "Lyra heilt wieder im Kloster Morgenstein. Mila will Heilerin werden, Tomek Schmied. Hanne will alles werden.":"Lyra heals again at Morgenstein Monastery. Mila wants to be a healer, Tomek a smith. Hanne wants to be everything.",
 "Lyra zog von Dorf zu Dorf und schrieb die Namen der Toten auf. Jeden einzelnen. Das Buch ist inzwischen dicker als das Landbuch des Ordens.":"Lyra went from village to village and wrote down the names of the dead. Every single one. Her book is now thicker than the Order's land register.",
 "Brann kaufte sich vom Sold ein Gasthaus an der Küste. Über der Theke hängt kein Siegel. Er trinkt dort jeden Abend auf jemanden, dessen Namen er nie sagt.":"Brann bought an inn on the coast with his pay. No seal hangs above the bar. Every evening he drinks to someone whose name he never says.",
 "Brann sah man zuletzt in einer Schenke im Süden. Er zahlte für jeden, der aus Weidenau kam. Er sagte, das sei kein Sold. Das sei Schuld.":"Brann was last seen in a tavern in the south. He paid for anyone who came from Weidenau. He said it wasn't pay. It was debt.",
 "Brann ritt nach Kessel. Dort steht wieder ein Haus. Über der Tür steht ein Name: Mira.":"Brann rode to Kessel. A house stands there again. Above the door is a name: Mira.",
 "Brann baute in Kessel ein Haus und hob Gräber aus, bis es 212 waren. Eines für jeden Namen. Er sagt, es fehlen nur noch elf Steine.":"Brann built a house in Kessel and dug graves until there were 212. One for every name. He says only eleven stones are still missing.",
 "Cassian wurde zum Ritter geschlagen. Er trägt sein Siegel mit Stolz und hat nie einen Riss darin gesehen. Er hat auch nie danach gesucht.":"Cassian was knighted. He wears his seal with pride and has never seen a crack in it. He never looked for one either.",
 "Cassian trägt keinen Rang mehr, nur seinen Namen. Er bewacht jetzt Kinder statt Mauern und sagt, das sei schwerer.":"Cassian holds no rank anymore, only his name. He guards children now instead of walls and says it's harder.",
 "Cassian blieb in der Garde. Man sagt, er nimmt nachts sein Siegel ab und sieht lange aus dem Fenster nach Süden.":"Cassian stayed in the guard. They say he takes off his seal at night and looks south out of the window for a long time.",
 "Tarek pflanzte in Kessel einen Apfelbaum neben den Brunnen. Er sagt, es sei der falsche Baum. Die Äpfel schmecken trotzdem.":"Tarek planted an apple tree beside the well in Kessel. He says it's the wrong tree. The apples taste good anyway.",
 "Tarek trägt kein neues Siegel. Er lehrt die, die eines tragen. Seine erste Lektion: Sieh zuerst hin. Dann urteile.":"Tarek wears no new seal. He teaches those who do. His first lesson: look first. Then judge.",
 "Tarek kam mit in die Berge. Er und Kael streiten bis heute darüber, wer damals vom Apfelbaum gefallen ist.":"Tarek came along to the mountains. He and Kael still argue about who fell out of the apple tree back then.",
 "Im Frühjahr fing der Orden einen Siegelbrecher mit silbernem Haar. Kael war dabei. {Er|Sie} sah nur einen Schatten, der etwas von einem Apfelbaum murmelte.":"In spring the Order caught a seal-breaker with silver hair. Kael was there. {He|She} saw only a shadow mumbling something about an apple tree.",
 "Von Tarek gibt es nur noch Geschichten. An Kreuzungen erzählen Kinder von einem Mann mit silbernem Haar, der sie nachts über die Grenze bringt.":"Only stories remain of Tarek. At crossroads, children tell of a man with silver hair who takes them across the border at night.",
 "Nox lief in der Nacht nach Weidenau fort und kam nie zurück. Manchmal heult es im Wald, wenn Kael vorbeireitet.":"Nox ran off the night after Weidenau and never came back. Sometimes something howls in the forest when Kael rides past.",
 "Nox wurde grau an Kaels Seite. Er knurrt bei jedem echten Schatten. Kinder dürfen auf ihm reiten, wenn er gute Laune hat.":"Nox went grey at Kael's side. He growls at every real shadow. Children may ride him when he's in a good mood.",
 "Serana verschwand mit Kaels halber Belohnung. Sie hinterließ einen Zettel: „Ehrlich verdient.“":"Serana vanished with half of Kael's reward. She left a note: “Honestly earned.”",
 "Serana stiehlt nur noch von Ordensleuten. Behauptet sie. Die Kinder in Weidenau haben auf einmal sehr gute Schuhe.":"Serana only steals from the Order now. So she claims. The children of Weidenau suddenly have very good shoes.",
 "Sigrun nahm ihren Sold und ging nach Norden. Sie zündet dort jeden Winter ein Feuer an. Für Weidenau, sagt sie.":"Sigrun took her pay and went north. Every winter she lights a fire there. For Weidenau, she says.",
 "Sigrun nahm ihren Sold nie an. Sie zündet jeden Winter ein Feuer für die, die nicht mehr da sind. Kael sitzt jetzt mit daran.":"Sigrun never took her pay. Every winter she lights a fire for those who are gone. Kael sits by it now too.",
 "Morla ist verschwunden. Vor ihrer Höhle in der Klamm steht ein umgestoßener Kessel. Kael träumt jede Nacht davon.":"Morla is gone. An overturned cauldron stands before her cave in the gorge. Kael dreams of it every night.",
 "Morlas Kessel ist nie leer. Wer an ihre Tür klopft, bekommt Haferbrei. Wer einen Orden trägt, bekommt ihn kalt.":"Morla's cauldron is never empty. Whoever knocks gets porridge. Whoever wears an Order badge gets it cold.",
 "Ivette wurde Hohepriesterin. Sie segnet die Siegel der Neuen. Manchmal zögert sie dabei und weiß nicht, warum.":"Ivette became High Priestess. She blesses the seals of the new recruits. Sometimes she hesitates and doesn't know why.",
 "Ivette zog durch die Grenzlande und heilte jeden, der darum bat. Sie fragte nie, ob jemand ein Siegel trug.":"Ivette travelled the borderlands and healed anyone who asked. She never asked whether they wore a seal.",
 "Die Letzte Dämmerung verschwand aus den Grenzlanden. Nur in Kessel liegt noch schwarzes Glas, und niemand hebt es auf.":"The Last Dusk vanished from the borderlands. Only in Kessel does black glass still lie about, and nobody picks it up.",
 "Nyra hört der Nacht noch immer zu. Sie sagt, sie sei stiller geworden. Fast friedlich.":"Nyra still listens to the night. She says it has grown quieter. Almost peaceful.",
 "Nyra hört der Nacht noch immer zu. Manchmal, sagt sie, singt die Nacht zurück.":"Nyra still listens to the night. Sometimes, she says, the night sings back.",
 "Magnus legte sein Amt nieder. Jeden Herbst kommt er nach Weidenau und repariert die Zäune. Er spricht mit niemandem.":"Magnus resigned his post. Every autumn he comes to Weidenau and mends the fences. He speaks to no one.",
 "Magnus stand ein Jahr lang auf dem Dorfplatz von Weidenau und hörte zu. Als niemand mehr etwas zu sagen hatte, ging er.":"For a year Magnus stood on the village square of Weidenau and listened. When nobody had anything left to say, he left.",
 "Was aus Magnus wurde, weiß niemand. Kael hat nie gefragt.":"Nobody knows what became of Magnus. Kael never asked.",
 "Feldherr Magnus führte den nächsten Feldzug an. Er nennt Kael seinen Stolz. Er hat nie wieder von Livia gesprochen.":"Marshal Magnus led the next campaign. He calls Kael his pride. He never spoke of Livia again.",
 "Im Winter erschlug Kael die Herrin der echten Schatten. Sie summte ein Lied, bis zuletzt. Über Grab sieben fällt seitdem Schnee, den keiner wegfegt.":"In winter Kael slew the mistress of the real shadows. She hummed a song to the very end. Since then, snow falls on grave seven and nobody sweeps it away.",
 "Auf Grab sieben steht jetzt nur noch ein Name: Livia. Jeden Morgen liegen dort frische Mondblumen. Kael sagt, {er|sie} bringe sie nicht. Wer dann?":"Grave seven now bears nothing but a name: Livia. Every morning fresh moonflowers lie there. Kael says it isn't {him|her} who brings them. Then who?",
 "Die echten Schatten kamen nie wieder. Aber in klaren Nächten summt der Wind über den Hügelgräbern ein Lied, und Kael kann nicht schlafen.":"The real shadows never returned. But on clear nights the wind hums a song over the barrows, and Kael cannot sleep.",
 "Sie kam nie in die Berge. Aber manchmal steht nachts eine Frau aus Schatten am Waldrand und hört zu, wenn Kael summt.":"She never came to the mountains. But some nights a woman made of shadow stands at the edge of the forest and listens when Kael hums.",
 "Man nennt {ihn|sie} Kael {den Reinen|die Reine}. {Er|Sie} schläft jede Nacht tief und fest. Das Siegel sorgt dafür.":"They call {him|her} Kael the Pure. {He|She} sleeps soundly every night. The seal sees to that.",
 "Kael pflegt in den Bergen Gräber und schnitzt Kindern Holzvögel. {Er|Sie} trägt kein Siegel mehr. Die Narbe darunter juckt bei Regen.":"In the mountains Kael tends graves and carves wooden birds for children. {He|She} no longer wears a seal. The scar beneath it itches when it rains.",
 "Kael legte das Siegel ab und stellte sich denen, die es geschmiedet hatten. Jeden Morgen läutet {er|sie} die Glocke in Weidenau. Einmal für jeden Namen.":"Kael took off the seal and stood against those who forged it. Every morning {he|she} rings the bell in Weidenau. Once for every name.",
 "Kael sieht jeden Menschen, wie er ist. Und jede Nacht die Gesichter von Weidenau. {Er|Sie} schläft nie eine Nacht durch und sagt, das sei gerecht.":"Kael sees every person as they are. And every night, the faces of Weidenau. {He|She} never sleeps through a night and says that is just."
});
