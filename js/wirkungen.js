// Sunseal · Aktive Wirkungen im Kampf: Symbole mit Restrunden an den Figuren und in der Kampfleiste, Erklärung als Text
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach kuenste.js, vor start.js).
// Neue Wirkung (Schlüssel in u.buf oder u.sts): hier in WK eintragen, sonst bleibt sie unsichtbar. Der Test meldet das.

/* ---------- Tabelle: n Name, gut 1 = hilft, i Symbol, p = Feld mit Restpunkten, dauer = endet nicht nach Runden ---------- */
const WK={
  atk:{n:'Angriff ↑',gut:1,i:'schwert'},zauber:{n:'Magie ↑',gut:1,i:'stern'},def:{n:'Abwehr ↑',gut:1,i:'schild'},
  huelle:{n:'Hülle',gut:1,i:'huelle',p:'huelleP'},rinde:{n:'Rinde',gut:1,i:'rinde',p:'rindeP'},engel:{n:'Schutzengel',gut:1,i:'engel'},
  nacht:{n:'Ausweichen ↑',gut:1,i:'ausweichen'},treu:{n:'Nox wacht',gut:1,i:'pfote'},quell:{n:'Regeneration',gut:1,i:'kreuz'},
  schwach:{n:'Angriff ↓',i:'bruch'},mark:{n:'Abwehr ↓',i:'riss'},
  gift:{n:'Gift',i:'tropfen',dauer:1},blind:{n:'Blind',i:'auge'},schlaf:{n:'Schlaf',i:'schlaf'},fessel:{n:'Gefesselt',i:'ranke'}};
// Symbole, 9x9 Punkte. Pfeil unten rechts: + nach oben, - nach unten
const WK_F={w:'#ffffff',h:'#d8e4ff',s:'#93a4cc',g:'#ffd866',G:'#b07a24',b:'#8ac8ff',B:'#3a7ad8',e:'#8af0a0',E:'#38a858',n:'#c8925a',N:'#7a4e28',v:'#c8b0ff',r:'#ff9080',k:'#180a1c','+':'#a8ffb0','-':'#ffb0a0'};
const WK_B={
  schwert:['......hw.','.....hws.','....hws..','...hws...','g.hws....','.ggs...+.','..gg..+++','.G.g...+.','G......+.'],
  bruch:['......hw.','.....hws.','....hw...','.........','g.hw.....','.ggs...-.','..gg...-.','.G.g..---','G......-.'],
  stern:['....v....','....v....','...vwv...','vvvwwwvv.','...vwv...','....v..+.','....v.+++','.......+.','.......+.'],
  schild:['wwwwwww..','wbbbbBw..','wbbbbBw..','wbbbBBw..','wbbbBBw..','.wbBBw.+.','..wBw.+++','...w...+.','.......+.'],
  riss:['www.www..','wbb.bBw..','wb.bbBw..','wbb.BBw..','wbbb.Bw..','.wb.Bw.-.','..w.w..-.','......---','.......-.'],
  huelle:['..bbbbb..','.b.....b.','b.ww....b','b.w.....b','b.......b','b.......b','b......bb','.b....bb.','..bbbbb..'],
  rinde:['.nnnnnnn.','.nNnnNnn.','.nNnnNnn.','.nnNnnNn.','.nnNnnNn.','.nNnnNnn.','.nNnnnNn.','..nnNnn..','...nnn...'],
  engel:['..ggggg..','.g.....g.','..ggggg..','.........','ww.....ww','www...www','.www.www.','..wwwww..','...w.w...'],
  ausweichen:['.........','v..v..w..','.v..v..w.','..v..v..w','...v..v.w','..v..v..w','.v..v..w.','v..v..w..','.........'],
  pfote:['..v...v..','.vv...vv.','.vv...vv.','v...v...v','vv.vvv.vv','v.vvvvv.v','..vvvvv..','..vv.vv..','.........'],
  kreuz:['...eee...','...ewE...','...ewE...','eeeewEeee','ewwwwwwwE','eEEewEEEE','...ewE...','...ewE...','...EEE...'],
  tropfen:['....e....','....e....','...eee...','..eewee..','..eweee..','.eeweeeE.','.eeeeeeE.','..eeeEE..','...EEE...'],
  auge:['........r','..www..r.','.w...wr..','w..Bbr..w','w..Brb..w','w..rBB..w','.wr...w..','.r.www...','r........'],
  schlaf:['.....hhhh','.......h.','......h..','hhhh.hhhh','...h.....','..h......','.h.......','hhhh.....','.........'],
  ranke:['..E...E..','.EeE.EeE.','E..eEe..E','E..EeE..E','.EeE.EeE.','E..eEe..E','E..EeE..E','.EeE.EeE.','..E...E..']};
// Plakette 11x11: blau mit Goldrand hilft, dunkelrot mit rotem Rand schadet
const wkBild={},wkUrl={};
function wkPlakette(k){
  if(wkBild[k])return wkBild[k];
  const w=WK[k],c=document.createElement('canvas');c.width=c.height=11;const x=c.getContext('2d');
  x.fillStyle=w.gut?'#e8bf5a':'#ff6a5a';x.fillRect(1,0,9,11);x.fillRect(0,1,11,9);
  x.fillStyle=w.gut?'#16245e':'#4a1226';x.fillRect(1,1,9,9);
  WK_B[w.i].forEach((z,j)=>{for(let i=0;i<9;i++){const f=WK_F[z[i]];if(f){x.fillStyle=f;x.fillRect(i+1,j+1,1,1)}}});
  return wkBild[k]=c;
}
const wkSrc=k=>wkUrl[k]||(wkUrl[k]=wkPlakette(k).toDataURL());

/* ---------- Was wirkt gerade? ---------- */
// Liste aus {k, r Restrunden, p Restpunkte}; Reihenfolge wie in WK
function wkListe(u){
  if(!u||u.hp<=0)return[];
  return Object.keys(WK).filter(k=>u.buf&&u.buf[k]>0||u.sts&&u.sts[k]).map(k=>{const w=WK[k];return{k,r:w.dauer?0:u.buf&&u.buf[k]||u.sts[k],p:w.p?u[w.p]||0:0}});
}
// max: So viele passen in die Zeile. Was nicht passt, steht als „+2“ dahinter; im Bild und im Text ist alles zu sehen.
const wkPlatz=s=>PC.an?8:s.mhp>999?2:3;
function wkHTML(u,max=8){const l=wkListe(u),n=l.length>max?max-1:l.length;return l.slice(0,n).map(({k,r})=>`<i class="wk${r===1?' bald':''}" title="${esc(tr(WK[k].n))}"><img src="${wkSrc(k)}" alt="">${r?`<b>${r}</b>`:''}</i>`).join('')+(l.length>n?`<b class="wkm">+${l.length-n}</b>`:'')}
// „Angriff ↑ 3 Runden · Hülle 84 LP, 2 Runden“
function wkText(u){return wkListe(u).map(({k,r,p})=>tr(WK[k].n)+(p?` ${p} ${tr('LP')},`:'')+(r?` ${r} ${tr(r===1?'Runde':'Runden')}`:'')).join(' · ')}
function wkNote(u,name){const t=wkText(u);if(!t)return false;B.msgEl.textContent=`${gT(name)}: ${t}`;B.msgEl.style.visibility='visible';return true}

/* ---------- Im Bild: rechts neben den Helden, unter den Füßen der Gegner ---------- */
const WK_G=9; // Kantenlänge in Spielpunkten
function wkReihe(l,x,y,je){
  const f=ZC.width/PC.breit,q=Math.max(1,Math.round(WK_G*f/11)),s=q*11/f,ab=s+4.5;
  l.forEach(({k,r},i)=>{
    const X=x+(i%je)*ab,Y=y+Math.floor(i/je)*(s+1.5);
    if(r===1)Z.globalAlpha=.55+.45*Math.abs(Math.sin(now/330));
    zVoll=true;Z.save();Z.setTransform(1,0,0,1,0,0);Z.imageSmoothingEnabled=false;Z.drawImage(wkPlakette(k),Math.round((X+pcRand())*f),Math.round(Y*f),q*11,q*11);Z.restore();
    Z.globalAlpha=1;
    if(r)zText(String(r),X+s+.6,Y+s+.4,7,r===1?'#ffb090':'#ffffff',{rand:2});
  });
}
let wkAlt='';
function wkZeichnen(){
  // Leiste nachziehen, sobald sich eine Wirkung ändert
  const alle=[...B.pa,...B.en],sig=alle.map(u=>wkListe(u).map(w=>w.k+w.r).join()).join('|');
  if(sig!==wkAlt){wkAlt=sig;updPanel()}
  if(B.lbk||B.win||kaNah())return;
  for(const e of B.en){const l=wkListe(e);if(!l.length||e.ox||e.oy)continue;
    const je=Math.min(4,l.length),b=je*(WK_G+4.5),z=Math.ceil(l.length/je);
    wkReihe(l,Math.max(2,Math.min(W-b-2,e.x+e.s*12-b/2)),Math.min(172-z*(WK_G+1.5),eF(e)[1]+(e.plan?12:3)),je)}
  B.pa.forEach((m,i)=>{const l=wkListe(m);if(!l.length||m.ox||m.oy)return;
    if(m.wm){wkReihe(l,233+12-l.length*(WK_G+4.5)/2,152,6);return}
    // Der vierte Held steht neben dem Tempo-Knopf: Seine Reihen beginnen höher, am Handy sind es höchstens zwei
    const[x,y]=pPos(i),X=x+27,je=Math.max(2,Math.min(3,Math.floor((W-X)/(WK_G+4.5))));wkReihe(l.slice(0,i===3&&!PC.an?4:6),X,y+(i===3?-7:5),je)});
}
Object.assign(I18N_D,{'Angriff ↑':'Attack ↑','Magie ↑':'Magic ↑','Abwehr ↑':'Defense ↑','Hülle':'Veil','Runde':'round','Runden':'rounds'});
