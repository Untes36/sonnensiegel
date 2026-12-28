// Sunseal · Stimmen, Klang, Schritte, Umgebungsgeräusche und Musik
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig.
/* ---------- Stimmen: Gemurmel statt echter Sprache ---------- */
const VOX={Kael:['m',.92,1],Kaela:['f',1.08,1],Lyra:['f',1.22,1],Brann:['m',.7,.94],Sigrun:['f',.92,1],Ivette:['f',1.28,1.04],Morla:['f',.78,.94],Aurelian:['m',.6,.88],Bischof:['m',.65,.9],Mara:['f',1.05,1],Mila:['f',1.5,1.08],Tomek:['m',1.5,1.06],Hanne:['f',1.55,1.06],Kind:['m',1.5,1.08],Junge:['m',1.5,1.08],Hexe:['f',.7,.92],Wache:['m',.85,1],Wirt:['m',.8,1],'':['n',1,.96]};
function voxOf(n){
  if(n==='Kael'&&S&&S.fem)n='Kaela';
  if(VOX[n])return VOX[n];
  let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))|0;const j=((h>>>3)%9)/40;
  const f=/(in|frau|mutter|hexe|tochter|magd|schwester|königin|witwe|äbtissin|herrin)$/i.test(n)||/^(Mara|Hanne|Mila|Ingrid|Greta|Elsa|Berta|Marta|Liese|Frieda|Agathe|Luise|Sieglinde|Wilma)/.test(n);
  const big=/drache|koloss|wächter|golem|ungeheuer|könig|wyrm|vharn|bestie|schatten|stimme/i.test(n);
  return f?['f',big?.75:1.02+j,1]:['m',big?.55:.8+j,big?.88:1];
}
const FORM={a:[750,1200],e:[480,1900],i:[320,2300],o:[500,900],u:[350,800],ä:[600,1700],ö:[450,1500],ü:[300,1700],y:[320,2200]};
let MUM=null;
function mumStart(rawName){MUM=OPT.voice?voxOf(rawName||''):null;if(MUM)MUM.k=0}
function mumble(ch,next){
  if(!MUM||muted||!OPT.sfx||!/[a-zäöüß]/i.test(ch))return;
  if(MUM.k++%2)return;
  try{if(!audio())return;
    const[sx,p,r]=MUM,c=AC.currentTime,base=(sx==='f'?235:sx==='m'?120:170)*p;
    const vw=((next||'')+ch).toLowerCase().match(/[aeiouäöüy]/),fm=FORM[vw?vw[0]:'a'];
    const o=AC.createOscillator(),f1=AC.createBiquadFilter(),f2=AC.createBiquadFilter(),g=AC.createGain(),m=AC.createGain();
    o.type='sawtooth';const fr=base*(1+(Math.random()-.5)*.22);o.frequency.setValueAtTime(fr,c);o.frequency.linearRampToValueAtTime(fr*(Math.random()<.5?.92:1.06),c+.07);
    f1.type=f2.type='bandpass';f1.frequency.value=fm[0]*(sx==='f'?1.12:1);f2.frequency.value=fm[1]*(sx==='f'?1.12:1);f1.Q.value=6;f2.Q.value=9;
    const d=.075/r,vol=.16*VOL[OPT.sfx];
    g.gain.setValueAtTime(.0001,c);g.gain.exponentialRampToValueAtTime(vol,c+.012);g.gain.exponentialRampToValueAtTime(.0001,c+d);
    o.connect(f1);o.connect(f2);f1.connect(m);f2.connect(m);m.gain.value=1.4;m.connect(g).connect(AC.destination);o.start(c);o.stop(c+d+.02);
  }catch(e){}
}
function mumBurst(rawName,text){mumStart(rawName);if(!MUM)return;const t=(text||'').replace(/[^a-zäöüß]/gi,'').slice(0,10);let j=0;const iv=setInterval(()=>{if(j>=t.length){clearInterval(iv);return}mumble(t[j],t[j+1]);j++},45)}

/* ---------- Klang ---------- */
let AC=null;
function sfx(t){
  if(muted||!OPT.sfx)return;
  try{
    if(!audio())return;
    const o=AC.createOscillator(),v=AC.createGain(),c=AC.currentTime;
    const f={blip:620,ok:880,back:330,hit:160,heal:990,no:110,lvl:1320,step:200}[t]||440;
    o.type=t==='hit'?'square':'triangle';
    o.frequency.setValueAtTime(f,c);
    if(t==='hit')o.frequency.exponentialRampToValueAtTime(50,c+.16);
    if(t==='heal'||t==='lvl')o.frequency.exponentialRampToValueAtTime(f*1.6,c+.2);
    v.gain.setValueAtTime((t==='blip'?.06:.12)*VOL[OPT.sfx],c);
    v.gain.exponentialRampToValueAtTime(.0001,c+.22);
    o.connect(v).connect(AC.destination);o.start(c);o.stop(c+.24);
  }catch(e){}
}

/* ---------- Schritte und Umgebungsklang ---------- */
const STEPK={'.':'gras',F:'gras',',':'erde',x:'erde',s:'sand',f:'stein',c:'stein',k:'stein',o:'stein',S:'stein',p:'holz',n:'schnee',v:'schnee',q:'moor',L:'teppich'};
let stepLR=0;
function stepSfx(tile){
  if(muted||!OPT.sfx||!OPT.amb)return;
  try{if(!audio()||AC.state!=='running')return;
    const k=STEPK[tile]||'erde',c=AC.currentTime,V0=VOL[OPT.sfx]*.9;stepLR^=1;const pf=stepLR?1:.88;
    const nz=(type,fq,q,d,v,off=0)=>{const s2=AC.createBufferSource();s2.buffer=NZ;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=fq*pf;fl.Q.value=q;const g2=AC.createGain();
      g2.gain.setValueAtTime(.0001,c+off);g2.gain.linearRampToValueAtTime(v*V0,c+off+.008);g2.gain.exponentialRampToValueAtTime(.0001,c+off+d);s2.connect(fl).connect(g2).connect(AC.destination);s2.start(c+off,Math.random()*.8);s2.stop(c+off+d+.02)};
    const os=(w,f0,f1,d,v)=>{const o=AC.createOscillator(),g2=AC.createGain();o.type=w;o.frequency.setValueAtTime(f0*pf,c);o.frequency.exponentialRampToValueAtTime(f1*pf,c+d);g2.gain.setValueAtTime(v*V0,c);g2.gain.exponentialRampToValueAtTime(.0001,c+d);o.connect(g2).connect(AC.destination);o.start(c);o.stop(c+d+.02)};
    if(k==='gras'){nz('bandpass',2600,.8,.07,.05);nz('lowpass',700,1,.05,.03)}
    else if(k==='erde'){nz('bandpass',1300,1.2,.06,.07);os('sine',110,70,.05,.04)}
    else if(k==='sand'){nz('highpass',3500,.7,.09,.04)}
    else if(k==='stein'){nz('highpass',2200,1,.035,.06);os('triangle',230,150,.04,.05)}
    else if(k==='holz'){os('triangle',150,95,.08,.09);nz('bandpass',800,3,.05,.04)}
    else if(k==='schnee'){nz('bandpass',3200,1.5,.05,.05);nz('bandpass',2400,1.5,.06,.05,.045)}
    else if(k==='moor'){nz('lowpass',420,4,.12,.09);os('sine',260,110,.12,.05)}
    else nz('lowpass',500,1,.05,.03);
  }catch(e){}
}
// Wind, Regen, Schnee und Nachtgrillen, je nach Gebiet
let AMBN=null;
function ambTick(){
  if(!AC||!NZ||AC.state!=='running')return;
  const draussen=S&&(mode==='walk'||mode==='battle'&&B&&weKampf(kgOrt())),wx=draussen&&wxOn()?WE:{},on=draussen&&OPT.amb&&OPT.sfx&&!muted,k=mode==='battle'?.5:1;
  const want={regen:on&&wx.regen?.055*wx.regen*k:0,wind:on?Math.max((wx.wind||0)*.2,(wx.schnee||0)*.14,(wx.nebel||0)*.07)*k:0};
  if(!AMBN){if(!want.regen&&!want.wind)return;AMBN={};
    const mk=(type,fq,q)=>{const s2=AC.createBufferSource();s2.buffer=NZ;s2.loop=true;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=fq;fl.Q.value=q;const g2=AC.createGain();g2.gain.value=0;s2.connect(fl).connect(g2).connect(AC.destination);s2.start();return{fl,g:g2}};
    AMBN.regen=mk('highpass',1400,.5);AMBN.regen2=mk('lowpass',380,.7);AMBN.wind=mk('bandpass',520,2.2);
    const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=.11;lg.gain.value=260;l.connect(lg).connect(AMBN.wind.fl.frequency);l.start();
    const l2=AC.createOscillator(),lg2=AC.createGain();l2.frequency.value=.07;lg2.gain.value=.5;l2.connect(lg2);AMBN.wl=lg2;l2.start()}
  const v=VOL[OPT.sfx]||0,t=AC.currentTime;
  AMBN.regen.g.gain.setTargetAtTime(want.regen*v,t,.6);AMBN.regen2.g.gain.setTargetAtTime(want.regen*1.4*v,t,.6);
  AMBN.wind.g.gain.setTargetAtTime(want.wind*v*(1+.45*Math.sin(t*.45)),t,.8);
  // Tropfen bei Regen, Grillen in der Nacht
  if(want.regen&&Math.random()<.05)stepPlip(v);
  if(on&&mode==='walk'&&!(wx.schnee>.05)&&!(wx.regen>.05)&&typeof isNight==='function'&&isNight()&&OUTDOOR.has(S.map)&&Math.random()<.025)cricket(v);
}
function stepPlip(v){const c=AC.currentTime,o=AC.createOscillator(),g2=AC.createGain();o.type='sine';const f=1400+Math.random()*1400;o.frequency.setValueAtTime(f,c);o.frequency.exponentialRampToValueAtTime(f*1.6,c+.04);g2.gain.setValueAtTime(.02*v,c);g2.gain.exponentialRampToValueAtTime(.0001,c+.06);o.connect(g2).connect(AC.destination);o.start(c);o.stop(c+.08)}
function cricket(v){const c=AC.currentTime,f=4200+Math.random()*600;for(let i=0;i<3;i++){const o=AC.createOscillator(),g2=AC.createGain(),t=c+i*.07;o.type='sine';o.frequency.value=f;g2.gain.setValueAtTime(.0001,t);g2.gain.linearRampToValueAtTime(.012*v,t+.01);g2.gain.exponentialRampToValueAtTime(.0001,t+.045);o.connect(g2).connect(AC.destination);o.start(t);o.stop(t+.06)}}
setInterval(()=>{try{ambTick()}catch(e){}},200);

/* ---------- Musik ---------- */
// {Kleiner|Kleine} Sequenzer: Noten als Text ("E5:2" = E5 für zwei Achtel, "." = Pause), Akkorde/Bass/Arpeggio werden aus Akkordfolgen erzeugt.
const NI={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const midi=n=>{const m=/^([A-G])([#b]?)(-?\d)$/.exec(n);return NI[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+(+m[3]+1)*12};
const mf=m=>440*Math.pow(2,(m-69)/12);
function sq(str,tr=0){const ev=[];let t=0;for(const tok of str.trim().split(/\s+/)){const[a,b]=tok.split(':'),d=b?+b:1;if(a!=='.')ev.push({t,d,n:a.split('+').map(x=>midi(x)+tr)});t+=d}return{ev,len:t}}
function chs(str){let t=0;return str.trim().split(/\s+/).map(tok=>{const[a,b]=tok.split(':'),d=+b,m=/^([A-G][#b]?)(m?)(7?)$/.exec(a);
  const r=NI[m[1][0]]+(m[1][1]==='#'?1:m[1][1]==='b'?-1:0),c={t,d,r,tn:[0,m[2]?3:4,7].concat(m[3]?[10]:[])};t+=d;return c})}
function padV(cs,oct=3){const ev=cs.map(c=>({t:c.t,d:c.d,n:c.tn.map(x=>c.r+x+(oct+1)*12)}));return{ev,len:cs.reduce((a,c)=>a+c.d,0)}}
function bassV(cs,pat,oct=2){const P=pat.trim().split(/\s+/).map(s=>{const[a,b]=s.split(':');return{o:a==='.'?null:+a,d:b?+b:1}});const ev=[];
  for(const c of cs){let t=0,i=0;while(t<c.d){const p=P[i++%P.length],d=Math.min(p.d,c.d-t);if(p.o!=null)ev.push({t:c.t+t,d,n:[c.r+p.o+(oct+1)*12]});t+=d}}
  return{ev,len:cs.reduce((a,c)=>a+c.d,0)}}
function arpV(cs,idx,oct=4,st=1){const I=idx.trim().split(/\s+/).map(Number),ev=[];
  for(const c of cs){const tones=[...c.tn,...c.tn.map(x=>x+12),...c.tn.map(x=>x+24)];let k=0;for(let t=0;t<c.d-1e-6;t+=st){const j=I[k++%I.length];if(!isNaN(j))ev.push({t:c.t+t,d:st,n:[c.r+tones[j]+(oct+1)*12]})}}
  return{ev,len:cs.reduce((a,c)=>a+c.d,0)}}
function drV(p){const ev=[];for(let i=0;i<p.length;i++)if(p[i]!=='.')ev.push({t:i/2,d:.5,k:p[i]});return{ev,len:p.length/2}}
const V=(type,o,s)=>({type,...o,...s});
function mkTracks(){
  const T={};
  // Titel: feierlich, D-Dur
  let c=chs('D:8 G:8 Bm:8 A:8 G:8 Em:8 A:8 D:8');
  T.title={bpm:76,loop:1,v:[
    V('lead',{w:'triangle',vol:.13,fx:1},sq('D5:3 E5:1 F#5:2 A5:2 G5:4 F#5:2 E5:2 D5:3 E5:1 F#5:2 B5:2 A5:6 .:2 B5:3 A5:1 G5:2 F#5:2 E5:3 F#5:1 G5:2 E5:2 F#5:3 E5:1 D5:2 C#5:2 D5:6 .:2')),
    V('pad',{vol:.016,cut:1100,fx:1},padV(c)),V('bass',{w:'triangle',vol:.15},bassV(c,'0:4 7:4')),
    V('arp',{w:'triangle',vol:.05,fx:1},arpV(c,'0 1 2 3 4 3 2 1',4))]};
  // Sonnenburg: würdevoller Marsch, C-Dur
  c=chs('C:8 Am:8 F:8 G:8 C:8 F:8 G:8 C:8');
  T.burg={bpm:96,loop:1,v:[
    V('lead',{w:'square',vol:.04,fx:1,vib:1},sq('C5:2 E5:2 G5:3 F5:1 E5:2 D5:2 C5:4 A4:2 C5:2 F5:3 E5:1 D5:6 .:2 E5:2 G5:2 C6:3 B5:1 A5:2 G5:2 F5:2 A5:2 G5:2 E5:2 D5:2 G4:2 C5:6 .:2')),
    V('pad',{vol:.014,cut:1000,fx:1},padV(c)),V('bass',{w:'triangle',vol:.16},bassV(c,'0:2 7:2')),
    V('drum',{vol:.6},drV('k...s...k...s.ss'))]};
  // Grenzweg: Aufbruch, G-Dur
  c=chs('G:8 D:8 C:8 Am:4 D:4 G:8 C:8 D:8 G:8');
  T.feld={bpm:126,loop:1,v:[
    V('lead',{w:'square',vol:.042,fx:1,vib:1},sq('G4:1 B4:1 D5:2 D5:1 E5:1 D5:2 B4:2 G4:2 A4:4 C5:1 E5:1 G5:2 G5:1 A5:1 G5:2 E5:2 C5:2 D5:4 G5:2 F#5:1 E5:1 D5:2 B4:2 C5:2 B4:1 A4:1 G4:2 E4:2 A4:2 B4:1 C5:1 D5:2 F#5:2 G5:6 .:2')),
    V('pad',{vol:.012,cut:1200,fx:1},padV(c)),V('bass',{w:'triangle',vol:.16},bassV(c,'0 0 7 0 12 0 7 0')),
    V('arp',{w:'square',vol:.014,fx:1},arpV(c,'0 1 2 3',4)),V('drum',{vol:.5},drV('k.h.s.h.k.k.s.h.'))]};
  // Weidenau: ruhiger Walzer, F-Dur
  c=chs('F:6 C:6 Bb:6 C:6 F:6 C7:6 Am:6 F:6');
  T.dorf={bpm:108,loop:1,v:[
    V('lead',{w:'triangle',vol:.13,fx:1,vib:1},sq('C5:2 F5:2 A5:2 G5:3 F5:1 E5:2 F5:2 D5:2 Bb4:2 C5:6 A4:2 C5:2 F5:2 E5:2 G5:2 Bb5:2 A5:3 G5:1 E5:2 F5:6')),
    V('pad',{vol:.011,cut:900,fx:1},padV(c)),V('bass',{w:'triangle',vol:.15},bassV(c,'0:2 7:2 12:2')),
    V('arp',{w:'triangle',vol:.045,fx:1},arpV(c,'0 1 2 3 2 1',4))]};
  // Nebelwald: geheimnisvoll, A-Moll (dorisch)
  c=chs('Am:8 Am:8 C:8 D:8 Am:8 Em:8 F:8 E:8');
  T.wald={bpm:80,loop:1,v:[
    V('lead',{w:'triangle',vol:.12,fx:1,vib:1},sq('E5:3 D5:1 C5:2 B4:2 A4:6 .:2 C5:3 D5:1 E5:2 G5:2 F#5:6 .:2 A5:3 G5:1 E5:2 D5:2 E5:4 C5:2 B4:2 A4:2 B4:2 C5:2 D5:2 E5:6 .:2')),
    V('pad',{vol:.014,cut:700,fx:1,slow:1},padV(c)),V('bass',{w:'triangle',vol:.14},bassV(c,'0:8')),
    V('arp',{w:'sine',vol:.05,fx:1},arpV(c,'0 1 2 3 4 3 2 1',4))]};
  // Alte Höhle: düster, D-Moll, mit Tropfen
  c=chs('Dm:8 Dm:8 Bb:8 A7:8 Dm:8 Dm:8 Bb:8 A:8');
  T.hoehle={bpm:66,loop:1,v:[
    V('lead',{w:'triangle',vol:.12,fx:1},sq('D4:4 F4:2 E4:2 D4:8 .:2 A4:2 Bb4:2 A4:2 G4:4 E4:4 F4:3 E4:1 D4:2 C#4:2 D4:8 .:2 F4:2 G4:2 A4:2 C#4:8')),
    V('pad',{vol:.014,cut:500,fx:1,slow:1},padV(c,3)),V('bass',{w:'triangle',vol:.16},bassV(c,'0:8')),
    V('arp',{w:'sine',vol:.05,fx:1},sq('.:12 A6:1 .:19 D7:1 .:31')),V('drum',{vol:.5},drV('k..k............'))]};
  // Kampf: episch, E-Moll, A- und B-Teil
  const bt='K.h.S.h.K.hKS.hh',sec='C'+bt.slice(1)+bt.repeat(6)+'K.h.S.h.SsSsSsSs';
  c=chs('Em:8 D:8 Em:8 G:8 Am:8 Bm:8 C:4 B:4 Em:8 G:8 D:8 Am:8 D:8 G:8 C:8 Am:4 B:4 Em:8');
  const bl='E5:1 E5:1 G5:1 E5:1 B5:2 A5:1 G5:1 F#5:2 E5:1 F#5:1 D5:4 E5:1 E5:1 G5:1 E5:1 B5:2 C6:1 D6:1 B5:6 .:2 C6:2 B5:1 A5:1 G5:2 A5:2 B5:2 A5:1 G5:1 F#5:2 D5:2 E5:2 G5:2 F#5:2 D#5:2 E5:6 .:2 G5:3 A5:1 B5:4 D6:2 C6:2 B5:2 A5:2 C6:3 B5:1 A5:4 F#5:2 G5:2 A5:4 B5:3 C6:1 D6:4 E6:2 D6:2 C6:2 B5:2 A5:2 B5:2 C6:2 D#6:2 E6:6 .:2';
  T.battle={bpm:152,loop:1,v:[
    V('lead',{w:'square',vol:.042,fx:1,vib:1},sq(bl)),V('brass',{vol:.03,cut:1600},sq(bl,-12)),
    V('pad',{vol:.012,cut:1400},padV(c)),V('bass',{w:'sawtooth',vol:.075,cut:700},bassV(c,'0 12 0 12 0 12 0 12')),
    V('arp',{w:'square',vol:.012,fx:1},arpV(c,'0 1 2 1',4,.5)),V('drum',{vol:.9},drV(sec+sec))]};
  // Bosskampf: wuchtig, C-Moll
  const bb='K.k.S.k.K.kKS.hh',bsec='C'+bb.slice(1)+bb.repeat(6)+'K.S.S.S.SSSSSSSS';
  c=chs('Cm:8 Fm:4 G:4 Cm:8 G:8 Ab:8 Eb:4 Bb:4 Ab:4 G:4 Cm:8');
  const ml='C5:1 C5:1 C5:1 Eb5:1 D5:1 C5:1 G4:2 Ab4:2 G4:1 F4:1 G4:4 C5:1 C5:1 C5:1 Eb5:1 F5:1 G5:1 Ab5:2 G5:6 .:2 Ab5:2 G5:1 F5:1 Eb5:2 F5:2 G5:2 F5:1 Eb5:1 D5:2 Bb4:2 C5:2 Eb5:2 D5:2 B4:2 C5:6 .:2';
  T.boss={bpm:144,loop:1,v:[
    V('lead',{w:'sawtooth',vol:.03,fx:1,vib:1,cut:2600},sq(ml)),V('brass',{vol:.035,cut:1200},sq(ml,-12)),
    V('pad',{vol:.013,cut:1100},padV(c)),V('bass',{w:'sawtooth',vol:.08,cut:600},bassV(c,'0 0 12 0 0 12 10 7')),
    V('arp',{w:'square',vol:.012,fx:1},arpV(c,'2 1 0 1',4,.5)),V('drum',{vol:1},drV(bsec))]};
  // Aurenhall: festlich, Glocken, B-Dur
  c=chs('Bb:8 F:8 Gm:8 Eb:8 Bb:8 Eb:8 F:8 Bb:8');
  T.stadt={bpm:112,loop:1,v:[
    V('lead',{w:'square',vol:.04,fx:1,vib:1},sq('F5:2 Bb5:2 D6:3 C6:1 Bb5:2 A5:2 G5:4 G5:2 A5:2 Bb5:2 Eb6:2 D6:6 .:2 D6:2 C6:2 Bb5:2 G5:2 Eb5:3 F5:1 G5:4 A5:2 Bb5:2 C6:2 A5:2 Bb5:6 .:2')),
    V('pad',{vol:.013,cut:1300,fx:1},padV(c)),V('bass',{w:'triangle',vol:.16},bassV(c,'0:2 7:2 12:2 7:2')),
    V('arp',{w:'sine',vol:.06,fx:1},arpV(c,'3 5 4 5',5,2)),V('drum',{vol:.5},drV('k.h.s.h.k.h.s.hs'))]};
  // Kerker: bedrückend, F-Moll, Kettengeklirr
  c=chs('Fm:8 Fm:8 Db:8 C:8 Fm:8 Bbm:8 Db:8 C:8');
  T.kerker={bpm:58,loop:1,v:[
    V('lead',{w:'triangle',vol:.12,fx:1},sq('F4:6 Ab4:2 G4:8 F4:4 Eb4:2 Db4:2 C4:8 .:2 F4:2 G4:2 Ab4:2 Bb4:6 Ab4:2 Ab4:4 G4:2 F4:2 E4:8')),
    V('pad',{vol:.015,cut:450,fx:1,slow:1},padV(c,3)),V('bass',{w:'triangle',vol:.17},bassV(c,'0:8')),
    V('drum',{vol:.55},drV('k.......m.......k...........m...'))]};
  // Möwenbucht: wehmütiges Seemannslied, D-Moll, 6/8
  c=chs('Dm:6 C:6 Dm:6 Am:6 F:6 C:6 Dm:6 A:6');
  T.bucht={bpm:96,loop:1,v:[
    V('lead',{w:'square',vol:.035,fx:1,vib:1,cut:2200},sq('A4:2 D5:1 D5:2 E5:1 E5:2 D5:1 C5:3 A4:2 D5:1 F5:2 E5:1 E5:3 A4:3 F5:2 G5:1 A5:2 F5:1 G5:2 F5:1 E5:2 C5:1 D5:2 E5:1 F5:2 E5:1 C#5:3 A4:3')),
    V('pad',{vol:.014,cut:900,fx:1},padV(c)),V('bass',{w:'triangle',vol:.15},bassV(c,'0:3 7:3')),
    V('arp',{w:'triangle',vol:.04,fx:1},arpV(c,'0 1 2 1 2 1',4)),V('drum',{vol:.6},drV('w.......................'))]};
  // Bergpass: kalt und weit, E-Moll
  c=chs('Em:8 C:8 D:8 Bm:8 Em:8 C:8 Am:8 B:8');
  T.pass={bpm:72,loop:1,v:[
    V('lead',{w:'triangle',vol:.12,fx:1,vib:1},sq('B4:4 E5:2 F#5:2 G5:6 F#5:2 E5:4 D5:4 F#5:6 .:2 B4:4 C5:2 D5:2 E5:6 G5:2 F#5:4 E5:2 D#5:2 E5:6 .:2')),
    V('pad',{vol:.016,cut:1400,fx:1,slow:1},padV(c)),V('bass',{w:'triangle',vol:.13},bassV(c,'0:8')),
    V('arp',{w:'triangle',vol:.035,fx:1},arpV(c,'0 2 1 2 0 2 1 2',5,2))]};
  // Kloster: ruhiger Choral, F-Dur
  c=chs('F:8 C:8 Dm:8 Bb:8 F:8 Gm:8 C:8 F:8');
  T.kloster={bpm:60,loop:1,v:[
    V('lead',{w:'sine',vol:.13,fx:1},sq('A4:4 C5:4 D5:4 C5:4 Bb4:4 A4:4 G4:8 A4:4 Bb4:4 C5:4 D5:4 C5:4 Bb4:2 A4:2 F4:8')),
    V('pad',{vol:.02,cut:900,fx:1,slow:1},padV(c)),V('bass',{w:'sine',vol:.14},bassV(c,'0:8')),
    V('drum',{vol:.4},drV('C...............................................................'))]};
  // Irrmoor: unheimlich, C-Moll
  c=chs('Cm:8 Ab:8 Fm:8 G:8 Cm:8 Db:8 Fm:8 G:8');
  T.moor={bpm:64,loop:1,v:[
    V('lead',{w:'triangle',vol:.11,fx:1,vib:1},sq('G4:6 Ab4:2 G4:4 Eb4:4 F4:6 Eb4:2 D4:8 G4:6 Ab4:2 Bb4:4 Ab4:4 F4:4 Eb4:4 D4:8')),
    V('pad',{vol:.016,cut:520,fx:1,slow:1},padV(c,3)),V('bass',{w:'triangle',vol:.15},bassV(c,'0:4 .:2 0:2')),
    V('arp',{w:'sine',vol:.03,fx:1},arpV(c,'0 . 2 . 1 . . .',5,2)),V('drum',{vol:.45},drV('w.......................k.......'))]};
  // Kathedrale: dunkle Orgel, D-Moll
  c=chs('Dm:8 Gm:8 A:8 Dm:8 Bb:8 Gm:8 E:8 A:8');
  T.dom={bpm:70,loop:1,v:[
    V('lead',{w:'square',vol:.035,fx:1,cut:1600},sq('D5:4 F5:4 A5:4 G5:2 F5:2 E5:4 C#5:4 D5:8 F5:4 G5:4 A5:4 Bb5:4 G#5:4 B5:4 A5:8')),
    V('pad',{vol:.022,cut:1300,fx:1},padV(c)),V('bass',{w:'square',vol:.06,cut:500},bassV(c,'0:4 0:4')),
    V('drum',{vol:.5},drV('k...............k.......k.......'))]};
  // Endkampf: Aurelian
  c=chs('Dm:8 Bb:8 C:8 A:8 Dm:8 Gm:8 A:8 A:8');
  T.final={bpm:152,loop:1,v:[
    V('lead',{w:'square',vol:.045,fx:1,vib:1},sq('D5:2 A5:2 F5:1 E5:1 D5:2 Bb5:2 A5:1 G5:1 F5:2 E5:2 G5:2 C#5:2 E5:2 A5:4 F5:2 E5:1 D5:1 Bb4:2 D5:2 G5:4 A5:2 G5:1 F5:1 E5:2 C#5:2 A4:2 E5:2 A5:4 .:10')),
    V('brass',{vol:.03,fx:1},padV(c,4)),V('bass',{w:'triangle',vol:.17},bassV(c,'0:1 0:1 7:1 0:1')),
    V('arp',{w:'square',vol:.02,fx:1},arpV(c,'0 1 2 3',4)),V('drum',{vol:.85},drV('k.h.s.h.k.k.s.h.k.h.s.h.k.kks.sC'))]};
  // Dornenklamm: karg und windig, E-phrygisch
  c=chs('Em:8 F:8 Em:8 Dm:8 Em:8 F:8 G:8 F:4 E:4');
  T.klamm={bpm:84,loop:1,v:[
    V('lead',{w:'triangle',vol:.12,fx:1,vib:1},sq('E5:4 F5:2 G5:2 A5:4 G5:2 F5:2 E5:6 .:2 D5:2 F5:2 A5:2 F5:2 E5:3 F5:1 G5:2 B5:2 C6:4 A5:2 F5:2 G5:2 D5:2 B4:2 D5:2 F5:2 C5:2 E5:2 G#4:2')),
    V('pad',{vol:.014,cut:650,fx:1,slow:1},padV(c,3)),V('bass',{w:'triangle',vol:.15},bassV(c,'0:3 0:1 7:4')),
    V('arp',{w:'sine',vol:.04,fx:1},arpV(c,'0 . 1 . 2 . 1 .',5)),V('drum',{vol:.5},drV('k...............k.......k.....w.'))]};
  // König Severus: prunkvoll und kalt, Es-Dur mit dunklen Wendungen
  c=chs('Eb:8 Cm:8 Ab:8 Bb:8 Eb:8 Gb:8 Ab:4 Bb:4 Eb:8');
  T.koenig={bpm:72,loop:1,v:[
    V('lead',{w:'square',vol:.035,fx:1,vib:1,cut:2000},sq('Bb4:2 Eb5:2 G5:3 F5:1 Eb5:2 D5:2 Eb5:2 C5:2 Eb5:2 Ab5:3 G5:1 F5:2 Eb5:2 F5:4 .:2 Bb5:3 Ab5:1 G5:2 Eb5:2 Gb5:3 F5:1 Eb5:2 Db5:2 C5:2 Eb5:2 D5:2 F5:2 Eb5:6 .:2')),
    V('brass',{vol:.03,cut:1200},sq('Eb4:8 C4:8 Ab3:8 Bb3:8 Eb4:8 Gb3:8 Ab3:4 Bb3:4 Eb4:8')),
    V('pad',{vol:.018,cut:1300,fx:1,slow:1},padV(c,4)),V('bass',{w:'triangle',vol:.16},bassV(c,'0:4 7:4')),
    V('drum',{vol:.55},drV('K.......s.......K...K...s...s.ss'))]};
  // Schattenreiter: galoppierend, E-Phrygisch
  c=chs('Em:4 F:4 Em:4 Dm:4 Em:4 F:4 G:4 F:4');
  const rl='E5:1 F5:1 G5:1 E5:1 B5:2 A5:1 G5:1 F5:2 E5:2 .:2 E5:1 F5:1 D5:1 F5:1 A5:2 G5:1 F5:1 E5:4 .:2 B5:1 C6:1 B5:1 G5:1 E5:2 F5:1 G5:1 A5:2 B5:2 .:2 C6:1 B5:1 A5:1 G5:1 F5:2 E5:1 D5:1 E5:4 .:2 E5:1 F5:1 G5:2 F5:1 E5:1 E5:2';
  T.reiter={bpm:168,loop:1,v:[
    V('lead',{w:'sawtooth',vol:.03,fx:1,cut:1800},sq(rl)),V('brass',{vol:.026,cut:900},sq(rl,-12)),
    V('pad',{vol:.016,cut:700,fx:1},padV(c,3)),V('bass',{w:'square',vol:.06,cut:450},bassV(c,'0 0 0 12 0 0 7 0')),
    V('arp',{w:'sine',vol:.035,fx:1},arpV(c,'0 1 2 1',4)),V('drum',{vol:1},drV('K.kkS.kkK.kkS.SS'))]};
  // Bosskampf gegen Menschen, die das Siegel als Schatten zeigt: das Dorflied in Moll
  c=chs('Dm:8 Gm:8 Dm:8 A:8 Dm:8 F:8 A:8 Dm:8');
  const tl='A4:2 D5:2 F5:2 E5:1 D5:1 Bb4:2 D5:2 G4:2 Bb4:2 A4:6 .:2 A4:2 C#5:2 E5:2 G5:2 F5:3 E5:1 D5:2 F5:2 A5:4 G5:2 F5:2 E5:2 D5:2 C#5:2 E5:2 D5:6 .:2';
  // Endkampf gegen die Mondlose, zweite Hälfte: das Wiegenlied als Spieluhr über dunklem Grund, D-Moll im Dreiertakt
  c=chs('Dm:6 Bb:6 Gm:6 A7:6 Dm:6 F:6 Gm:3 A7:3 Dm:6');
  T.wiegenlied={bpm:132,loop:1,v:[
    V('lead',{w:'sine',vol:.13,fx:1},sq(LIEDTON.join(' '),12)),V('lead',{w:'triangle',vol:.06,fx:1,vib:1},sq(LIEDTON.join(' '))),
    V('pad',{vol:.02,cut:700,fx:1,slow:1},padV(c)),V('bass',{w:'triangle',vol:.17},bassV(c,'0:2 7:1 0:2 7:1')),
    V('arp',{w:'sine',vol:.035,fx:1},arpV(c,'0 1 2 3 2 1',4)),V('drum',{vol:.7},drV('K..k..S..k..K..k..S..k.s'))]};
  T.trauer={bpm:132,loop:1,v:[
    V('lead',{w:'triangle',vol:.13,fx:1,vib:1},sq(tl)),V('brass',{vol:.022,cut:1100},sq(tl,-12)),
    V('pad',{vol:.013,cut:900,fx:1},padV(c)),V('bass',{w:'sawtooth',vol:.06,cut:500},bassV(c,'0 0 12 0 7 0 12 7')),
    V('arp',{w:'sine',vol:.045,fx:1},arpV(c,'2 1 0 1',5,1)),V('drum',{vol:.8},drV('k.h.s.h.k.hks.h.'))]};
  // Bosskampf gegen den Orden: Orgel und Marsch, G-Moll
  c=chs('Gm:8 Eb:8 F:8 D:8 Gm:8 Cm:8 D:8 Gm:8');
  const ol='G5:2 D5:2 G5:2 A5:2 Bb5:3 A5:1 G5:2 Eb5:2 F5:2 C5:2 F5:2 G5:2 A5:6 .:2 Bb5:2 A5:2 G5:2 D5:2 Eb5:2 G5:2 C6:2 Bb5:2 A5:2 F#5:2 D5:2 F#5:2 G5:6 .:2';
  T.orden={bpm:140,loop:1,v:[
    V('lead',{w:'square',vol:.04,fx:1,vib:1,cut:2400},sq(ol)),V('brass',{vol:.032,cut:1300},sq(ol,-12)),
    V('pad',{vol:.02,cut:1500,fx:1},padV(c,4)),V('bass',{w:'square',vol:.055,cut:550},bassV(c,'0 0 0 0 7 7 12 7')),
    V('drum',{vol:.95},drV('K.k.S.k.K.kKS.SS'))]};
  // Sieg-Fanfare
  T.win={bpm:150,v:[
    V('lead',{w:'square',vol:.05,fx:1,vib:1},sq('G4:1 C5:1 E5:1 G5:2 .:1 E5:1 F5:1 G5:1 A5:1 B5:1 C6:7')),
    V('lead',{w:'square',vol:.03,fx:1},sq('E4:1 G4:1 C5:1 E5:2 .:1 C5:1 D5:1 E5:1 F5:1 G5:1 E5:7')),
    V('pad',{vol:.014,cut:1600,fx:1},sq('.:11 C4+E4+G4:7')),
    V('bass',{w:'triangle',vol:.17},sq('C3:3 .:1 G2:2 F2:2 G2:3 C3:7')),V('drum',{vol:.8},drV('k...k...s...k.k.s.s.s.C'))]};
  // Niederlage
  c=chs('Am:4 F:4 E:4 Am:8');
  T.lose={bpm:60,v:[
    V('lead',{w:'triangle',vol:.13,fx:1,vib:1},sq('E5:2 D5:2 C5:2 B4:2 A4:2 G#4:2 A4:8')),
    V('pad',{vol:.015,cut:700,fx:1,slow:1},padV(c)),V('bass',{w:'triangle',vol:.15},bassV(c,'0:8')),V('drum',{vol:.6},drV('C'))]};
  // Kessel: einsam, A-Moll, wie eine alte Spieluhr
  c=chs('Am:8 F:8 C:8 E:8 Am:8 Dm:8 E:8 Am:8');
  T.kessel={bpm:62,loop:1,v:[
    V('lead',{w:'triangle',vol:.11,fx:1},sq('E5:4 C5:2 B4:2 A4:8 C5:2 D5:2 E5:4 G#4:8 E5:2 F5:2 E5:2 D5:2 F5:4 D5:4 B4:4 G#4:4 A4:8')),
    V('pad',{vol:.014,cut:520,fx:1,slow:1},padV(c,3)),V('bass',{w:'triangle',vol:.14},bassV(c,'0:8')),
    V('arp',{w:'sine',vol:.035,fx:1},arpV(c,'0 . 2 . 4 . 2 .',5,2))]};
  T.wacht=T.kerker;T.garten=T.wald;T.archiv=T.dom;T.mine=T.hoehle;T.grab=T.moor;
  return T;
}
let TR=null,MU=null,MB=null,ECHO=null,NZ=null,BGM=null;
function audio(){
  if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return null}}
  if(!MB){const comp=AC.createDynamicsCompressor();comp.connect(AC.destination);
    MB=AC.createGain();MB.gain.value=musVol();MB.connect(comp);
    const d=AC.createDelay(1);d.delayTime.value=.32;const fb=AC.createGain();fb.gain.value=.28;const w=AC.createGain();w.gain.value=.22;
    d.connect(fb).connect(d);d.connect(w).connect(MB);ECHO=d;
    NZ=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const a=NZ.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
    TR=mkTracks()}
  return AC}
function env(gn,t,dur,vol,a,sus,rel){const p=gn.gain;p.setValueAtTime(.0001,t);p.linearRampToValueAtTime(vol,t+a);p.setTargetAtTime(vol*sus,t+a,.12);p.setTargetAtTime(.0001,t+Math.max(a,dur),rel/3)}
function tone(v,f,t,dur,out){
  const g2=AC.createGain();let last=g2;const ty=v.type;
  if(v.cut){const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=v.cut;g2.connect(fl);last=fl}
  last.connect(out.dry);if(v.fx)last.connect(out.wet);
  const os=[];const add=(w,det)=>{const o=AC.createOscillator();o.type=w;o.frequency.value=f;o.detune.value=det;o.connect(g2);os.push(o)};
  let a=.008,sus=.7,rel=.08,vol=v.vol;
  if(ty==='pad'){add('sawtooth',-7);add('sawtooth',7);a=v.slow?.6:.18;sus=.85;rel=.5;if(!v.cut){}}
  else if(ty==='brass'){add('sawtooth',-5);add('sawtooth',5);a=.03;sus=.6;rel=.08}
  else if(ty==='arp'){add(v.w,0);sus=.35;rel=.06}
  else if(ty==='bass'){add(v.w,0);sus=.8;rel=.05}
  else{add(v.w,0);sus=.65;rel=.12;if(v.vib&&dur>.25){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=5.5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(9,t+Math.min(.4,dur));l.connect(lg);os.forEach(o=>lg.connect(o.detune));l.start(t);l.stop(t+dur+rel+.1)}}
  env(g2,t,dur,vol,a,sus,rel);
  for(const o of os){o.start(t);o.stop(t+dur+rel*2+.05)}
}
function drum(k,t,vol,out){
  const hit=(w,f0,f1,d,v)=>{const o=AC.createOscillator(),g2=AC.createGain();o.type=w;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);g2.gain.setValueAtTime(v*vol,t);g2.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g2).connect(out.dry);o.start(t);o.stop(t+d+.02)};
  const nz=(type,fq,d,v,off=0)=>{const s=AC.createBufferSource();s.buffer=NZ;s.playbackRate.value=1;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=fq;const g2=AC.createGain();g2.gain.setValueAtTime(v*vol,t);g2.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl).connect(g2).connect(out.dry);s.start(t,Math.random()*.5);s.stop(t+d+.02)};
  if('kKC'.includes(k))hit('sine',150,42,.16,.55);
  if('sS'.includes(k)){nz('highpass',1200,.13,.16);hit('triangle',220,120,.07,.18)}
  if('hKS'.includes(k))nz('highpass',7500,.04,.045);
  if(k==='C')nz('highpass',4500,1.1,.1);
  if(k==='m'){nz('bandpass',3200,.35,.08);hit('square',1840,1700,.25,.025);hit('square',2610,2500,.18,.015)}
  if(k==='w'){const s2=AC.createBufferSource();s2.buffer=NZ;s2.loop=true;const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=700;const g3=AC.createGain();g3.gain.setValueAtTime(.0001,t);g3.gain.linearRampToValueAtTime(.09*vol,t+1.4);g3.gain.linearRampToValueAtTime(.0001,t+3.6);s2.connect(fl).connect(g3).connect(out.dry);s2.start(t);s2.stop(t+3.7)}
}
function mTick(){
  if(!AC||!MU||AC.state!=='running')return;
  const ahead=AC.currentTime+.3,e=60/MU.tr.bpm/2;
  MU.tr.v.forEach((v,i)=>{const p=MU.p[i];
    for(;;){if(p.i>=v.ev.length){if(!MU.tr.loop||!v.ev.length)break;p.i=0;p.b+=v.len}
      const ev=v.ev[p.i],t=MU.t0+(p.b+ev.t)*e;if(t>ahead)break;
      if(t>=AC.currentTime-.02){if(v.type==='drum')drum(ev.k,t,v.vol,MU.out);else for(const n of ev.n)tone(v,mf(n),t,ev.d*e*.95,MU.out)}
      p.i++}});
}
setInterval(mTick,60);
function music(name){
  if(MU&&MU.name===name)return;
  if(!AC||AC.state!=='running'||!TR)return;
  if(MU){const o=MU.out;o.dry.gain.setTargetAtTime(0,AC.currentTime,.12);o.wet.gain.setTargetAtTime(0,AC.currentTime,.12);setTimeout(()=>{o.dry.disconnect();o.wet.disconnect()},1500)}
  MU=null;if(!name||!TR[name])return;
  const dry=AC.createGain(),wet=AC.createGain();dry.connect(MB);wet.connect(ECHO);
  MU={name,tr:TR[name],t0:AC.currentTime+.15,out:{dry,wet},p:TR[name].v.map(()=>({i:0,b:0}))};mTick();
}
// Das Wiegenlied: drei Verse. Dieselbe Melodie spielt auch die Musik in der zweiten Hälfte des Endkampfs.
const LIEDTON=['A4:2 D5:1 F5:2 E5:1 D5:4 Bb4:2 G4:2 Bb4:1 D5:2 Bb4:1','A4:4 .:2 A4:2 D5:1 F5:2 G5:1 A5:4 F5:2','G5:2 F5:1 E5:2 C#5:1 D5:4 .:2'];
// Singt einen Vers (0–2) und dämpft solange die Musik; gibt die Dauer in Millisekunden zurück
function singLied(n){
  const v=sq(LIEDTON[n%3]),e=60/132/2*1.35,ms=v.len*e*1000;
  if(muted||!OPT.sfx||!audio()||AC.state!=='running')return ms;
  const t0=AC.currentTime+.05,dry=AC.createGain(),wet=AC.createGain();dry.gain.value=VOL[OPT.sfx];wet.gain.value=VOL[OPT.sfx]*.6;dry.connect(AC.destination);
  const d=AC.createDelay(1);d.delayTime.value=.28;wet.connect(d).connect(dry);
  if(MU){const m=MU.out;for(const x of[m.dry,m.wet]){x.gain.setTargetAtTime(.15,AC.currentTime,.1);x.gain.setTargetAtTime(1,t0+ms/1000,.4)}}
  for(const ev of v.ev)for(const no of ev.n){tone({type:'lead',w:'triangle',vol:.2,fx:1,vib:1},mf(no),t0+ev.t*e,ev.d*e*.95,{dry,wet});tone({type:'lead',w:'sine',vol:.08},mf(no+12),t0+ev.t*e,ev.d*e*.6,{dry,wet})}
  setTimeout(()=>{dry.disconnect();wet.disconnect();d.disconnect()},ms+1500);
  return ms;
}
function wantMusic(){
  if(BGM)return BGM;
  if(mode==='title'||mode==='end')return'title';
  if(mode==='walk'&&S)return S.map;
  return MU?MU.name:null;
}
// Audio darf erst nach einer Berührung starten (Handy-Browser)
for(const t of ['pointerdown','keydown','touchend'])addEventListener(t,()=>{if(audio()&&AC.state!=='running')AC.resume()},{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden)AC.suspend();else AC.resume()});
