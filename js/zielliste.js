// Sunseal · Zielliste: Nebenziele nach Ort oder nach Kapitel geordnet, mit Hinweis, was man verpassen könnte
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach questwechsel.js, vor start.js).
/* Gezeigt wird nur, was goalTeile() ohnehin kennt. Über Unentdecktes verrät die Liste nichts.
   Wie lange ein Ziel offen bleibt, steht nirgends von Hand: zlFristen() stellt sich die späteren Kapitel vor und fragt goalTeile(),
   ob das Ziel dort noch in der Liste stünde. Neue Nebenziele brauchen deshalb hier keinen Eintrag.
   Ausnahme: Was die Hauptgeschichte verlangt, kann man nicht verpassen und gehört in ZL_PFLICHT. */
const ZL_PFLICHT=/^(grenze|kessel|hauke|bertold|koloss|stadt|turm|ttfehlt|k[678]_.*)$/;
// Bloße Tipps, die später zwar verschwinden, aber weiter gelten: Die Schmiedin arbeitet auch nach Kapitel 5
const ZL_TIPP=new Set(['schmied']);
// Kleine Karten zählen in der Liste zum Ort davor
const ZL_ZU={dom:'stadt',archiv:'stadt',kerker:'burg',garten:'wald',wurzelgrund:'wald',glashalle:'kessel',wacht:'feld',mine:'feld',kloster:'pass',hoehle:'klamm'};
const ZL_ORTE=['burg','feld','dorf','stadt','wald','kessel','bucht','pass','moor','klamm','grab','nimmertag'];
const zlOrt=m=>{const o=weltOrt(m);return ZL_ZU[o]||o};
const zlOrtName=o=>tr(MAPS[o]?MAPS[o].name:o);

/* ---------- Bis wann ist ein Ziel offen? ---------- */
// Spätere Stände der Geschichte: [Kapitel, was dann gilt]. Kapitel 6 zweimal, am Anfang des Wegs nach Aurenhall und kurz vor dem Ende (nach Kapitel 7).
const ZL_WEG={hexe:1,ch3:1,klamm:1,stein:1,hoehle:1,auEnde:1,final:1,endB:1,route:1,vorNacht:1};
const ZL_SPAETER=[
  [3,s=>{s.chap=3;Object.assign(s.flags,{hexe:1,ch3:1})}],
  [4,s=>{s.chap=3;Object.assign(s.flags,{hexe:1,ch3:1,au:2,auW:s.flags.auW||'o'})}],
  [5,s=>{s.chap=4;Object.assign(s.flags,{hexe:1,ch3:1,klamm:1,stein:1,hoehle:1,au:7,auW:s.flags.auW||'o',auEnde:1})}],
  [6,s=>zlWeg(s,{})],[6,s=>zlWeg(s,{k6:7,k6End:1,k7:6,k7End:1,k8:6,k8End:1,livGrab:1,turmTop:1})]];
// Mit dem Siegel verlässt auch Brann die Gruppe
function zlWeg(s,f){s.chap=4;s.seal=false;s.party=s.party.filter(m=>m.id!=='brann');Object.assign(s.flags,ZL_WEG,{au:7,auW:s.flags.auW||'o'},f)}
// Map: Name des Ziels → letztes Kapitel, in dem es offen ist. Ziele ohne Frist fehlen.
function zlFristen(side){
  const F=new Map(),k=kapStand(),f=S.flags;
  if(!k||!k.nr||k.nr>5||S.auR||f.endB||f.endA||f.lichtWeg)return F;
  const echt=S,da=[];
  try{
    for(const[nr,vor]of ZL_SPAETER){if(nr<=k.nr)continue;
      S=JSON.parse(JSON.stringify(echt));vor(S);
      const L=new Map(goalTeile().side.map(x=>[x.k,x])),d=da.find(d=>d.nr===nr);
      if(d)for(const[a,b]of L)d.L.set(a,b);else da.push({nr,L})}
  }catch(e){console.error(e);return F}finally{S=echt}
  for(const x of side){if(ZL_PFLICHT.test(x.k)||ZL_TIPP.has(x.k))continue;
    let ab=0;for(let i=da.length-1;i>=0;i--){const y=da[i].L.get(x.k);if(y&&(y.z||!x.z))break;ab=da[i].nr}
    if(ab)F.set(x.k,ab-1)}
  return F;
}
const zlFristText=(fr,nr)=>fr===nr?'Nur noch in diesem Kapitel':`Nur bis Kapitel ${fr}`;

/* ---------- Gruppen ---------- */
// Jede Gruppe: {n: Überschrift, L: Ziele}. Beide Ordnungen enthalten jedes Ziel genau einmal.
function zlNachOrt(side){
  const hier=zlOrt(S.map),G=new Map(),ohne=[];
  for(const x of side){if(!x.z){ohne.push(x);continue}const o=zlOrt(x.z.map);G.has(o)?G.get(o).push(x):G.set(o,[x])}
  const rang=o=>o===hier?-1:(ZL_ORTE.indexOf(o)+1||99);
  const A=[...G].sort((a,b)=>rang(a[0])-rang(b[0])).map(([o,L])=>({n:zlOrtName(o)+(o===hier?' · '+gT('Du bist hier'):''),L}));
  if(ohne.length)A.push({n:gT('Ohne festen Ort'),L:ohne});return A;
}
function zlNachKapitel(side,F,nr){
  const A=[],zu=(n,L)=>{if(L.length)A.push({n:gT(n),L:[...L.filter(x=>x.z),...L.filter(x=>!x.z)]})};
  for(const fr of[...new Set(F.values())].sort((a,b)=>a-b))zu(zlFristText(fr,nr),side.filter(x=>F.get(x.k)===fr));
  zu('Gehört zur Hauptgeschichte',side.filter(x=>ZL_PFLICHT.test(x.k)));
  zu(F.size?'Auch später noch möglich':'Offene Nebenziele',side.filter(x=>!F.has(x.k)&&!ZL_PFLICHT.test(x.k)));
  return A;
}

/* ---------- Menü „Ziele“ ---------- */
Object.assign(MI,{
 art_ort:['...kkkkkk...','..krrrrrrk..','.krrrrrrrrk.','.krrkwwkrrk.','.krrwwwwrrk.','.krrkwwkrrk.','.krrrrrrrrk.','..krrrrrrk..','...krrrrk...','....krrk....','.....kk.....','............'],
 art_kapitel:['.kkkkkkkkkk.','.kGGGGGGGGk.','..kppppppk..','..kpyyyypk..','...kpyypk...','....kyyk....','....kpyk....','...kppypk...','..kppyyppk..','..kpyyyypk..','.kGGGGGGGGk.','.kkkkkkkkkk.']});
let zlReiter=0;// zuletzt gewählter Reiter, gilt bis zum Neuladen
async function zieleMenu(){
  let wahlK='',oben=0;
  while(true){
    const{main,side}=goalTeile(),N=nebenziele(),haupt=!N.length||!S.zielOhne,F=zlFristen(side),nr=(kapStand()||{}).nr;
    const zeile=(x,u,eilig)=>{const a=N.find(n=>n.k===x.k);
      return{k:x.k,l:gT(x.t),r:a?gT('Markiert'):'',ic:!x.z?miURL('zInfo'):a?zielFahne(a.art):miURL('zLeer'),dis:!x.z,u,eilig}};
    const liste=(G,u)=>[{k:'',l:gT(main),r:haupt?gT('Markiert'):'',ic:miURL(haupt?'zHaupt':'zLeer'),kopf:gT('Hauptziel')},
      ...G.flatMap(g=>g.L.map((x,i)=>({...zeile(x,...u(x)),kopf:i?'':`${g.n} (${g.L.length})`}))),{k:'fertig',l:gT('Fertig'),ic:''}];
    const frist=x=>F.has(x.k)?[gT(zlFristText(F.get(x.k),nr)),F.get(x.k)===nr]:['',false];
    const R=[{a:'ort',l:gT('Nach Ort'),items:liste(zlNachOrt(side),frist)},
      {a:'kapitel',l:gT('Nach Kapitel'),items:liste(zlNachKapitel(side,F,nr),x=>[x.z?zlOrtName(zlOrt(x.z.map)):'',false])}];
    const it=R[zlReiter].items,o={cls:'center zielm',title:gT('Welche Ziele willst du markieren?')+(N.length?` (${N.length}/${Z_ART.length})`:''),reiter:R,reiterText:1,ri:zlReiter,start:Math.max(0,it.findIndex(x=>x.k===wahlK))};
    const wahl=menu(it,o);
    // Die Liste bleibt beim An- und Abwählen an derselben Stelle stehen
    const d=UI.querySelector('.zielm');if(d){d.scrollTop=oben;d.addEventListener('scroll',()=>{if(d.isConnected)oben=d.scrollTop})}
    const r=await wahl;zlReiter=o.ri;const x=r<0?null:R[o.ri].items[r];
    if(!x||x.k==='fertig')return;wahlK=x.k;
    const P_=zielPlaetze().map(k=>side.some(n=>n.k===k)?k:null);
    if(!x.k){
      if(!N.length){toast('Ohne Nebenziel bleibt das Hauptziel markiert.');continue}
      S.zielOhne=haupt?1:0;
    }else{
      const i=P_.indexOf(x.k);
      if(i>=0)P_[i]=null;
      else{let f=Z_ART.findIndex((_,i)=>!P_[i]);if(f<0)f=P_.findIndex(k=>!N.some(n=>n.k===k));/* ein ruhendes Ziel macht Platz */if(f<0){toast('Mehr als vier Nebenziele gehen nicht. Wähle erst eins ab.');continue}
        P_[f]=x.k;if(!OPT.guide)toast('Der Pfeil ist in den Einstellungen unter „Zielhilfe“ ausgeschaltet.')}
      if(!P_.some(k=>k))S.zielOhne=0;
    }
    S.ziele=Array.from(P_,k=>k||null);GPc=null;
  }
}

wrEN({'Nach Ort':'By Place','Nach Kapitel':'By Chapter','Ohne festen Ort':'No Fixed Place','Nur noch in diesem Kapitel':'Only during this chapter',
 'Gehört zur Hauptgeschichte':'Part of the main story','Auch später noch möglich':'Still possible later','Offene Nebenziele':'Open Side Goals'});
for(let i=1;i<=5;i++)I18N_D[`Nur bis Kapitel ${i}`]=`Only until chapter ${i}`;
