// Sunseal · Barbier Valentin in Aurenhall: schneidet jedem Helden eine von zehn neuen Frisuren
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach frisuren2.js, vor start.js).
/* Die Frisuren selbst stehen in frisuren.js und frisuren2.js (FRI_WAHL). Hier: Valentin, sein Stuhl, die Auswahl mit Vorschau, was die Helden dazu sagen.
   S.fri[pid] = 1 bis 10, fehlt = wie früher. Flagge: barbier 1 = einmal mit ihm gesprochen. */
const BB_PREIS=20,BB_ORT=[20,14],BB_STUHL=[19,14];

/* ---------- Valentin ---------- */
LK.valentin={hair:'#4a2e22',hs:'short',beard:'#4a2e22',skin:'#ecc09a',a:{t:'tunic',c:'#8a2f42'},belt:'#e8dcc0',legs:'#2e2c3c'};
NF.valentin={f:'glatt',bart:'schnauz',auge:'schmal',iris:'#5a7a4a',schuerze:'#f2ead8',spott:1};
nfAnmelden('valentin');PORT['Barbier Valentin']='valentin';

/* ---------- Stuhl und Stange ---------- */
ORT_BILD.barbierstuhl=(R,x,y)=>{
  R(x,y+13,17,3,'rgba(0,0,0,.35)');
  // Stange mit laufenden Streifen
  R(x-1,y-12,5,27,'#1a1020');R(x,y-9,3,20,'#f4ecdc');
  const z=Math.floor(now/160)%6;
  for(let i=0;i<20;i++){const q=(i+z)%6;if(q<2)R(x+(i%3),y-9+i,1,1,'#c8374a');if(q===3)R(x+(i%3),y-9+i,1,1,'#3e64b0')}
  R(x,y-11,3,2,'#e8bf5a');R(x,y-11,1,1,'#fff0b0');R(x,y+11,3,3,'#b8862e');
  // Stuhl mit hoher Lehne
  R(x+5,y-6,11,20,'#1a1020');R(x+6,y-5,9,9,'#8e2c3c');R(x+7,y-4,3,7,'#b84a58');R(x+6,y-5,9,1,'#d8a04a');
  for(const[a,b]of[[8,-2],[12,-2],[10,1]])R(x+a,y+b,1,1,'#e8bf5a');
  R(x+4,y+3,13,6,'#1a1020');R(x+5,y+4,11,3,'#a83a4a');R(x+5,y+4,11,1,'#d0606c');R(x+4,y+2,2,3,'#d8a04a');R(x+15,y+2,2,3,'#d8a04a');
  R(x+5,y+7,11,1,'#5e1c2a');R(x+9,y+9,3,4,'#8a8ea0');R(x+9,y+9,1,4,'#d0d4e0');R(x+6,y+12,9,2,'#5a5c6a');R(x+6,y+12,9,1,'#a0a4b4')};
{const alt=ents;ents=function(){const a=alt();if(!S||S.tt||S.rb||S.map!=='stadt'||!a.some(e=>e.id==='schmiedin'))return a;
  const frei=([x,y])=>!a.some(e=>e.x===x&&e.y===y);
  if(!frei(BB_ORT))return a;
  const l=[{id:'barbier',x:BB_ORT[0],y:BB_ORT[1],look:'valentin',talk:bbRede}];
  if(frei(BB_STUHL))l.push({id:'bbstuhl',x:BB_STUHL[0],y:BB_STUHL[1],prop:'barbierstuhl',talk:bbRede});
  return[...a,...l]}}

/* ---------- Schild über dem Kopf: eine Schere ---------- */
SVC_ID.barbier='b';SVC.b=['Barbier','#e07a8a'];
{const alt=svcIcon;svcIcon=function(g,k,x,y,z=1){if(k!=='b')return alt(g,k,x,y,z);
  const P=(c,a,b,w=1,h=1)=>{g.fillStyle=c;g.fillRect(x+a*z,y+b*z,w*z,h*z)};
  for(const[a,b]of[[1,0],[1,1],[2,2],[5,0],[5,1],[4,2],[3,3]])P('#5a6478',a,b);
  P('#8a98aa',1,0);P('#8a98aa',5,0);P('#c8374a',0,4,3,3);P('#c8374a',4,4,3,3);P('#f8f0dc',1,5);P('#f8f0dc',5,5)}}

/* ---------- Was gesagt wird ---------- */
Object.assign(I18N_D,{Barbier:'Barber','Barbier Valentin':'Barber Valentin','Wen frisieren?':'Whose hair?','Haare schneiden':'Get a haircut','Ein wenig plaudern':'Chat a little','Nein, danke':'No, thank you',
  'Wie früher':'As Before','Haare wieder wie früher':'Restore the old hair','Andere ansehen':'See others',umsonst:'free',trägt:'worn',
  'Unter dem Kopfschutz sieht man davon nichts. Soll er unsichtbar werden? Er schützt trotzdem.':'Nobody can see it under that headgear. Hide the headgear? It still protects.','Ja, verbergen':'Yes, hide it','Nein, so lassen':'No, leave it',
  'Was darf es sein?':'What will it be?','Dafür reicht das Gold nicht.':'Not enough gold for that.'});
fRegel('Schneiden für {0} Gold','Cut for {0} gold');
szNeu({
  bb0:[['Barbier Valentin','Halt! Nicht bewegen. ...Wer hat Euch das angetan?','Stop! Don’t move. ...Who did this to you?'],['K','Was denn?','Did what?'],['Barbier Valentin','Dieses Haar. Setzt Euch. Valentin richtet das. Für zwanzig Gold sogar mit Würde.','That hair. Sit down. Valentin will fix it. For twenty gold, even with dignity.']],
  bbNox:[['Barbier Valentin','Und der große Graue?','And the big gray one?'],['','Nox zeigt dem Barbier alle Zähne.','Nox shows the barber every one of his teeth.'],['Barbier Valentin','...Steht ihm ausgezeichnet, so wie es ist.','...It suits him perfectly, just as it is.']],
  bbS1:[['Barbier Valentin','Ich schneide auch den Novizen das Haar. Am Morgen, bevor sie ihr Siegel bekommen.','I cut the novices’ hair too. In the morning, before they receive their seals.'],['Barbier Valentin','Da plappern sie ohne Ende. Und am Abend grüßen sie mich, als hätten wir uns nie gesehen.','They chatter without end. And in the evening they greet me as if we had never met.'],['K','Die Aufregung.','The excitement.'],['Barbier Valentin','Ja. Das wird es sein.','Yes. That must be it.']],
  bbS2:[['Barbier Valentin','Ein Barbier hört alles und weiß nichts. So wird man alt in dieser Stadt.','A barber hears everything and knows nothing. That is how you grow old in this city.']],
  bbS3:[['Barbier Valentin','Letzte Woche saß hier ein Ritter und fragte dreimal, wie sein Hund heißt.','Last week a knight sat here and asked me three times what his dog was called.'],['Barbier Valentin','Ich habe Bello gesagt. Er war sehr erleichtert.','I said Rex. He was very relieved.']],
  bbO1:[['Barbier Valentin','Ihr tragt es nicht mehr. ...Dann darf ich Euch etwas zeigen.','You no longer wear it. ...Then I may show you something.'],['','Unter dem Stuhl steht eine Schachtel. Darin liegen Hunderte Locken, jede mit einem Namen.','There is a box beneath the chair. Inside lie hundreds of locks of hair, each with a name.'],['Barbier Valentin','Die Novizen haben mir am Morgen erzählt, wer sie sind. Einer musste es sich ja merken.','The novices told me in the morning who they were. Someone had to remember.']],
  bbO2:[['K','Ist meine Locke auch dabei?','Is mine in there too?'],['Barbier Valentin','Ihr wart vor meiner Zeit. Aber fragt ruhig jedes Mal, wenn Ihr hier sitzt.','You were before my time. But do ask every time you sit here.']]
});
// Nach dem Schnitt: ein Satz des Helden; Kennung wie in S.fri
szNeu({
  bbkael:[['K','Ordentlich. So soll ein Ritter aussehen.','Neat. That is how a knight should look.',()=>S.seal],['K','Ein anderer Mann im Spiegel. Wenigstens außen.','A different man in the mirror. On the outside, at least.',()=>!S.seal]],
  bbkaela:[['K','Ordentlich. Und es bleibt mir beim Kämpfen aus den Augen.','Neat. And it stays out of my eyes in a fight.',()=>S.seal],['K','Eine andere Frau im Spiegel. Wenigstens außen.','A different woman in the mirror. On the outside, at least.',()=>!S.seal]],
  bblyra:[['Lyra','Oh! Ich glaube, ich drehe mich heute öfter um.','Oh! I think I’ll be turning my head a lot today.']],
  bbbrann:[['Brann','Hm. Zieht am Nacken. ...Gefällt mir.','Hm. Drafty at the neck. ...I like it.']],
  bbcassian:[['Cassian','Sehe ich jetzt älter aus? Bitte sagt ja.','Do I look older now? Please say yes.']],
  bbivette:[['Ivette','Es ist schön. Sagt es bitte nicht zu laut, sonst werde ich rot.','It’s lovely. Please don’t say so too loudly, or I’ll blush.']],
  bbmorla:[['Morla','Nicht übel. Ich habe Männer für weniger verschont.','Not bad. I have spared men for less.']],
  bbsigrun:[['Sigrun','Hält das im Sturm? Gut. Dann ist es fertig.','Will it hold in a storm? Good. Then it’s done.']],
  bbserana:[['Serana','Perfekt. Auf meinen Steckbriefen sehe ich noch aus wie vorher.','Perfect. My wanted posters still show the old me.']],
  bbtarek:[['Tarek','So erkennt mich niemand. ...Ich mich auch nicht.','Nobody will know me like this. ...Neither do I.']],
  bbhasel:[['Hasel','Die abgeschnittenen Haare nehme ich mit. Vögel bauen gern damit.','I’ll take the cut hair with me. Birds love to build with it.']],
  bblevin:[['Levin','Hält auch bei offenem Feuer? Ich frage aus Erfahrung.','Will it hold up near an open flame? I ask from experience.']]
});

/* ---------- Gespräch und Auswahl ---------- */
const bbMensch=m=>({...m,vampG:0,wolfG:0}),bbPid=m=>lookOf(bbMensch(m)).pid,bbLeute=()=>S.party.filter(m=>FRI_WAHL[bbPid(m)]);
let bbWen=0;
async function bbRede(){
  if(!S.flags.barbier){await sz('bb0');S.flags.barbier=1;save()}
  while(true){
    const r=await ask('Was darf es sein?',['Haare schneiden','Ein wenig plaudern','Nein, danke'],'Barbier Valentin');
    if(r===0)await bbStuhl();
    else if(r===1){const n=has('wolf')?['bbNox']:[];await(S.seal?szReihe('barbier',[...n,'bbS1','bbS3','bbS2']):szReihe('barbier2',['bbO1','bbO2']))}
    else return;
  }
}
async function bbStuhl(){
  while(true){
    const L=bbLeute();let m=L[0];if(bbWen>=L.length)bbWen=0;
    if(L.length>1){const pk=el('pickpor','<canvas width="64" height="60"></canvas>'),pc=pk.querySelector('canvas');
      const name=x=>{const w=FRI_WAHL[bbPid(x)][(S.fri&&S.fri[bbPid(x)]||0)-1];return w?w[1]:'Wie früher'};
      const r=await menu(L.map(x=>({l:x.n,r:name(x)})),{cls:'side',title:'Wen frisieren?',start:bbWen,move:i=>{bbWen=i;drawPort(pc,lookOf({...bbMensch(L[i]),eq:{...L[i].eq,h:null}}),'neutral')}});
      pk.remove();if(r<0)return;m=L[r]}
    await bbSchnitt(m);if(L.length===1)return;
  }
}
async function bbSchnitt(m){
  const pid=bbPid(m),W=FRI_WAHL[pid],jetzt=()=>S.fri&&S.fri[pid]||0;let pos=jetzt()?jetzt()-1:0;
  while(true){
    const d=el('panel eqp bbp','<div class="eqg"><canvas class="eqpor" width="64" height="60"></canvas><canvas class="eqfig" width="150" height="166"></canvas><div><h3></h3><div class="est"></div></div></div>');
    const cv=d.querySelector('.eqfig'),pc=d.querySelector('.eqpor');d.querySelector('h3').textContent=m.n;d.querySelector('.est').textContent=isEN()?S.gold+' gold':S.gold+' Gold';
    // ohne Kopfschutz, damit man die Haare sieht; fri überschreibt, was im Spielstand steht
    const zeig=n=>{const o={...lookOf({...bbMensch(m),eq:{...m.eq,h:null}}),h:null,fri:n||undefined};drawPort(pc,o,n===jetzt()?'neutral':'freundlich');
      const x=cv.getContext('2d');x.imageSmoothingEnabled=false;x.fillStyle='#16246e';x.fillRect(0,0,150,166);x.fillStyle='#22358f';x.fillRect(0,152,150,14);
      if(o.w&&o.w.t==='sense')o.wa=SE_ZEIGEN;fig({...o,pose:'idle',eye:'open'},58,65,3,{ctx:x,hd:1})};
    const nr=i=>i<W.length?i+1:0,preis=n=>n?BB_PREIS:0;
    const it=[...W.map(w=>w[1]),'Wie früher'].map((l,i)=>({l,r:nr(i)===jetzt()?'trägt':nr(i)?BB_PREIS+' G':'umsonst'}));
    zeig(nr(pos));
    const r=await menu([...it,{l:'Fertig'}],{host:d,start:pos,move:i=>i<it.length&&zeig(nr(i))});
    if(r<0||r===it.length){d.remove();return}
    pos=r;const n=nr(r);if(n===jetzt()){d.remove();continue}
    // am Handy zeigt erst das Antippen die Frisur, darum hier noch einmal fragen
    zeig(n);const reicht=S.gold>=preis(n);
    const ja=await menu([{l:!reicht?'Dafür reicht das Gold nicht.':n?`Schneiden für ${BB_PREIS} Gold`:'Haare wieder wie früher',dis:!reicht},{l:'Andere ansehen'}],{host:d,title:it[r].l,start:reicht?0:1});
    d.remove();if(ja!==0)continue;
    S.gold-=preis(n);S.fri=S.fri||{};if(n)S.fri[pid]=n;else delete S.fri[pid];
    await fadeTo(1,250);for(let i=0;i<4;i++){bbSchnipp();await sleep(170)}save();await fadeTo(0,350);
    await sz('bb'+pid);
    if(m.eq.h&&!(S.helmAus&&S.helmAus[m.id])&&await ask('Unter dem Kopfschutz sieht man davon nichts. Soll er unsichtbar werden? Er schützt trotzdem.',['Ja, verbergen','Nein, so lassen'])===0){(S.helmAus=S.helmAus||{})[m.id]=1;save()}
    return;
  }
}
// Zwei kurze, helle Schläge: die Schere
function bbSchnipp(){
  if(muted||!OPT.sfx)return;
  try{if(!audio()||!NZ)return;for(const[q,f]of[[0,5200],[.055,3600]]){const s=AC.createBufferSource(),b=AC.createBiquadFilter(),v=AC.createGain(),c=AC.currentTime+q;s.buffer=NZ;b.type='bandpass';b.frequency.value=f;b.Q.value=5;
    v.gain.setValueAtTime(.16*VOL[OPT.sfx],c);v.gain.exponentialRampToValueAtTime(.0001,c+.05);s.connect(b).connect(v).connect(AC.destination);s.start(c);s.stop(c+.06)}}catch(e){}
}
