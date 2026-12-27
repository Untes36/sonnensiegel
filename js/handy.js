// Sunseal · Handy: große Tasten unter dem Bild, Antippen zum Laufen und Zielen, sprechende Knöpfe
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach pc.js, vor start.js).
// Am PC (PC.an) ist nichts davon sichtbar. Die Vormerkung schneller Tipps steht in laufWunsch() und gilt überall.

if(OPT.hand==null)OPT.hand=0; // 0 = Steuerkreuz links, 1 = rechts
const handAn=()=>document.body.classList.toggle('hand',!!OPT.hand);
{const alt=fitFS;fitFS=function(){alt();document.body.classList.toggle('handy',!PC.an);handAn()};fitFS()}

/* ---------- Laufen: vorgemerkter Druck, sonst der angetippte Weg ---------- */
const HY_MERK=400; // so lange (ms) gilt ein Druck, der mitten im Schritt kam
const hyFrisch=()=>P.w&&performance.now()-P.w.t<HY_MERK?P.w:(P.w=null);
const hyRichtung=()=>{if(held.length)return held[held.length-1];const w=hyFrisch();return w&&DV[w.a]?w.a:null};
// Ein vorgemerkter Druck auf OK, Menü oder eine große Taste kommt dran, sobald der Schritt fertig ist
function hyKnopf(){const w=hyFrisch();if(!w||DV[w.a])return false;P.w=null;if(w.f)w.f();else act(w.a);return true}
let HW=null; // angetippter Weg: {map,x,y: Feld, auf dem Kael jetzt stehen muss; w: Richtungen; tx,ty: Ziel; id: wer dort steht; r: Blickrichtung am Ende}
function hyWegWeiter(){
  if(!HW)return null;
  if(HW.map!==S.map||HW.x!==S.x||HW.y!==S.y){HW=null;return null}
  if(!HW.w.length){const z=HW;HW=null;
    if(z.id!=null){const[dx,dy,r]=DV[z.r],e=entAt(S.x+dx,S.y+dy);if(e&&e.id===z.id){S.dir=r;run(interact)}}
    return null}
  const d=HW.w[0],[dx,dy]=DV[d];if(solidAt(S.x+dx,S.y+dy)){HW=null;return null}
  HW.w.shift();HW.x+=dx;HW.y+=dy;return d;
}
// Kürzester Weg. Ausgänge betritt Kael nur, wenn genau dorthin getippt wurde.
function hyWeg(sx,sy,tx,ty,e){
  const M=MAPS[S.map],R=M.rows,mw=R[0].length,mh=R.length,zu=new Set(),K=(x,y)=>y*mw+x;
  for(const q of ents())zu.add(K(q.x,q.y));for(const q of M.exits)if(q.x!==tx||q.y!==ty)zu.add(K(q.x,q.y));
  const von=new Map([[K(sx,sy),null]]),Q=[[sx,sy,0]],ab=(x,y)=>Math.abs(x-tx)+Math.abs(y-ty);let best=[sx,sy];
  for(let i=0;i<Q.length;i++){const[x,y,n]=Q[i];if(ab(x,y)<ab(...best))best=[x,y];if(ab(x,y)===(e?1:0))break;if(n>=70)continue;
    for(const d in DV){const nx=x+DV[d][0],ny=y+DV[d][1],k=K(nx,ny);
      if(nx<0||ny<0||nx>=mw||ny>=mh||von.has(k)||zu.has(k)||SOLID.has(tileAt(M,nx,ny)))continue;von.set(k,[x,y,d]);Q.push([nx,ny,n+1])}}
  if(ab(...best)>(e?1:3))return null;
  const w=[];for(let p=von.get(K(...best));p;p=von.get(K(p[0],p[1])))w.unshift(p[2]);
  return{w,x:best[0],y:best[1]};
}
function hyTippKarte(X,Y){
  const m=MAPS[S.map],[cx,cy]=kamera(m.rows[0].length*T,m.rows.length*T),wx=X+Math.floor(cx),wy=Y+Math.floor(cy);
  let tx=Math.floor(wx/T),ty=Math.floor(wy/T);const E=ents(),da=(x,y)=>E.find(e=>e.x===x&&e.y===y&&(e.talk||e.foe));
  // Figuren ragen über ihr Feld hinaus: Ein Tipp auf den Kopf meint die Figur darunter
  let e=da(tx,ty);if(!e){const u=da(tx,ty+1);if(u&&(u.look||u.lk)){e=u;ty++}}
  const sx=P.moving?P.tx:S.x,sy=P.moving?P.ty:S.y;
  held.length=0;P.w=null;HW=null;
  if(!e&&tx===sx&&ty===sy){act('ok');return}
  const z=hyWeg(sx,sy,tx,ty,e);if(!z||!e&&!z.w.length){sfx('no');return}
  HW={map:S.map,x:sx,y:sy,w:z.w,tx:e?tx:z.x,ty:e?ty:z.y,id:e?e.id:null,foe:!!(e&&e.foe)};
  if(e)HW.r=Object.keys(DV).find(d=>z.x+DV[d][0]===tx&&z.y+DV[d][1]===ty);
  buzz();
}
function hyMarke(ox,oy){if(HW)zielRing(HW.tx*T+8-ox,HW.ty*T+11-oy,HW.foe?'rosa':'neben')}

/* ---------- Antippen im Bild ---------- */
function hyTippKampf(X,Y,h){
  const en=!!B.hl,L=en?aliveEn():B.pa;let b=-1,bd=1;
  L.forEach((u,i)=>{const[x,y]=en?eC(u):pC(u),rx=en?u.s*12+12+(u.breit||0):17,ry=en?u.s*18+10:20,q=Math.max(Math.abs(X-x)/rx,Math.abs(Y-y)/ry);if(q<bd){bd=q;b=i}});
  const k=b>=0&&h.d.querySelector(`button[data-j="${b}"]`);if(k)k.click();
}
document.getElementById('screen').addEventListener('click',e=>{
  if(PC.an||!S||e.target.closest('.box,button,a,input,textarea')||!(e.target===cv||e.target===UI||e.target===e.currentTarget))return;
  const r=cv.getBoundingClientRect(),X=(e.clientX-r.left)/r.width*PC.breit,Y=(e.clientY-r.top)/r.height*H,h=stack[stack.length-1];
  if(mode==='battle'){if(h&&h.d&&B&&h.d.classList.contains('tgt'))hyTippKampf(X,Y,h);return}
  if(h){const l=UI.lastElementChild;if(l&&l.classList.contains('dlg')&&!h.d)act('ok');return} // Gespräch: Tippen irgendwo ins Bild blättert weiter
  if(mode==='walk'&&!busy&&!pending)hyTippKarte(X,Y);
});

/* ---------- Große Tasten zwischen Bild und Steuerkreuz ---------- */
// Offenes Menü: dieselben Punkte noch einmal in Fingergröße. Beim Laufen: die wichtigsten Fenster.
const HY_KURZ=[['Karte',()=>act('map')],['Ziele',()=>kurz('KeyN')],['Ausrüstung',()=>kurz('KeyR')],['Gegenstände',()=>kurz('KeyI')],['Status',()=>kurz('KeyG')],['Tagebuch',()=>kurz('KeyT')]];
const LEI=document.createElement('div');LEI.id='leiste';document.querySelector('.pad').before(LEI);
const HY_SPERRE=180; // ms nach einem Wechsel: ein Doppeltipp trifft nicht aus Versehen das nächste Menü
let leiAlt='',leiZeit=0,leiNeu=0,leiMenu=null;
function leisteZeigen(){
  const h=stack[stack.length-1];leiMenu=h&&h.d&&h.d.isConnected?h.d:null;
  let html=null,cls='';
  if(leiMenu){
    const R=[...leiMenu.querySelectorAll('.mr button')],L=[...leiMenu.querySelectorAll('button[data-j]')];
    const text=b=>(b.querySelector('span')||b).textContent;
    cls=L.length&&L.every(b=>b.querySelector('.mi'))?'bilder':L.some(b=>(text(b)+((b.querySelector('em')||{}).textContent||'')).length>25)?'lang':'';
    html=(R.length>1?`<div class="lr">${R.map(b=>`<button data-r="${b.dataset.r}" class="${b.className}" aria-label="${esc(b.getAttribute('aria-label'))}">${b.innerHTML}</button>`).join('')}</div>`:'')+
      L.map(b=>`<button data-j="${b.dataset.j}" class="${b.classList.contains('dis')?'dis':''}">${b.innerHTML}</button>`).join('');
  }else if(mode==='walk'&&S&&!busy&&!stack.length&&!S.rb&&!S.tt){
    cls='drei';html=HY_KURZ.map(([l],i)=>`<button data-k="${i}"><img class="mi" src="${miURL(l)}" alt=""><span>${esc(gT(l))}</span></button>`).join('');
  }
  LEI.classList.toggle('ruht',html==null); // Zwischen zwei Menüs bleibt das letzte blass stehen, dann flackert nichts
  if(html==null)return;
  if(cls+html!==leiAlt){leiAlt=cls+html;leiNeu=performance.now();const o=LEI.scrollTop,gl=LEI.childElementCount;LEI.className=cls;LEI.innerHTML=html;LEI.scrollTop=gl===LEI.childElementCount?o:0;LEI.wahl=null}
  if(leiMenu){const on=leiMenu.querySelector('button.on[data-j]'),j=on?on.dataset.j:null;
    if(LEI.wahl!==j){LEI.wahl=j;for(const b of LEI.querySelectorAll('[data-j]')){const an=b.dataset.j===j;b.classList.toggle('on',an);
      if(an){const t=b.offsetTop-LEI.offsetTop,u=t+b.offsetHeight;if(t<LEI.scrollTop)LEI.scrollTop=t-4;else if(u>LEI.scrollTop+LEI.clientHeight)LEI.scrollTop=u-LEI.clientHeight+4}}}}
}
LEI.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||LEI.classList.contains('ruht')||performance.now()-leiNeu<HY_SPERRE)return;
  buzz();
  if(b.dataset.k!=null){const f=HY_KURZ[b.dataset.k][1];HW=null;if(P.moving)P.w={a:'taste',f,t:performance.now()};else f();return}
  const z=leiMenu&&leiMenu.querySelector(b.dataset.r!=null?`[data-r="${b.dataset.r}"]`:`button[data-j="${b.dataset.j}"]`);if(z)z.click();
});

/* ---------- A und B sagen, was sie tun ---------- */
const HY_A=document.querySelector('.ab .a'),HY_B=document.querySelector('.ab .b');
function hyKappe(b,t,hell){t=gT(t).toUpperCase();if(b.dataset.cap!==t)b.dataset.cap=t;b.classList.toggle('hell',!!hell)}
function handyTick(){
  if(HW&&(mode!=='walk'||stack.length))HW=null;
  if(PC.an||now-leiZeit<60)return;leiZeit=now;
  leisteZeigen();
  if(mode==='walk'&&S&&!busy&&!stack.length){if(!P.moving){const v=vorKael();hyKappe(HY_A,v||'OK',v)}hyKappe(HY_B,'Menü')}
  else if(stack.length){hyKappe(HY_A,'OK');hyKappe(HY_B,'Zurück')}
  {const d=UI.querySelector('.hyt');if(d&&(stack.length||mode!=='walk'))d.remove()}
  if(!OPT.hyT&&mode==='walk'&&!busy&&!stack.length&&S&&!S.rb&&!S.tt&&fade<=0){OPT.hyT=1;saveOpt();
    const d=document.createElement('div');d.className='uw hyt';d.innerHTML=`<p>${esc(gT('Tipp: Tippe auf den Boden, um hinzulaufen, oder auf eine Figur, um sie anzusprechen.'))}</p>`;UI.appendChild(d);
    requestAnimationFrame(()=>d.classList.add('an'));setTimeout(()=>d.remove(),6500)}
}
function handyHilfe(){
  return info('<h3>Steuerung</h3>'+['Steuerkreuz: Daumen auflegen und in die Richtung gleiten lassen.','Auf den Boden tippen: hinlaufen. Auf eine Figur tippen: hingehen und ansprechen.','A bestätigt, spricht an und öffnet Truhen. B geht zurück und öffnet das Menü.','Im Kampf kannst du Gegner und Gefährten direkt antippen, wenn du ein Ziel wählst.','Die großen Tasten unter dem Bild zeigen immer das offene Menü.','Linkshänder können das Steuerkreuz in den Einstellungen nach rechts legen.'].map(t=>`<p>${t}</p>`).join(''));
}
Object.assign(I18N_D,{
 'Tipp: Tippe auf den Boden, um hinzulaufen, oder auf eine Figur, um sie anzusprechen.':'Tip: tap the ground to walk there, or tap someone to talk to them.',
 'Steuerkreuz: Daumen auflegen und in die Richtung gleiten lassen.':'Direction pad: rest your thumb on it and slide the way you want to go.',
 'Auf den Boden tippen: hinlaufen. Auf eine Figur tippen: hingehen und ansprechen.':'Tap the ground to walk there. Tap someone to walk over and talk to them.',
 'A bestätigt, spricht an und öffnet Truhen. B geht zurück und öffnet das Menü.':'A confirms, talks and opens chests. B goes back and opens the menu.',
 'Im Kampf kannst du Gegner und Gefährten direkt antippen, wenn du ein Ziel wählst.':'In battle, you can tap enemies and companions directly when choosing a target.',
 'Die großen Tasten unter dem Bild zeigen immer das offene Menü.':'The big buttons below the picture always show the open menu.',
 'Linkshänder können das Steuerkreuz in den Einstellungen nach rechts legen.':'Left-handed? You can move the direction pad to the right in the settings.',
 'Steuerkreuz':'Direction pad','Links':'Left','Rechts':'Right'});
