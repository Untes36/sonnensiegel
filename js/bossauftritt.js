// Sunseal · Boss-Auftritte: Jeder Boss betritt den Kampf auf seine Weise, dann schlägt sein Name groß ins Bild
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach wetter.js, vor start.js).
// battle() in kampf.js ruft boaDraussen(), bossIntro() und boaFertig(). drawBossBars() und boaVor() ruft drawBattle in start.js.
// Hier steckt nur das Aussehen, an Werten und Zügen ändert sich nichts.
//
// Ein neuer Boss braucht unter seiner Kennung in EN:
//   BOA_ZEILE  [Beiname, englisch]; wen das Siegel verfälscht (nicht trueF), dazu [wahrer Beiname, englisch]
//   BOA_SZENE  den Auftritt: async (e,z)=>{...}. Wahre Menschen hinter dem Siegel treten ohne Siegel einfach heran (boaMensch).
// In der Szene bringt z den Boss ins Bild (z.gehen, z.fallen, z.steigen, z.nah, z.schemen, z.fliegen) und lässt ihn wuchtig ankommen (z.wucht).
// Der Name kommt mit z.name(), spätestens am Ende von selbst. Warten und bewegen nur mit z.w und z.an, sonst greift das Überspringen nicht.

/* ---------- Beinamen ---------- */
const BOA_ZEILE={
  hirte:['Fürst der verlorenen Herde','Lord of the Lost Flock','Er hat nur Schafe gehütet','He only ever tended sheep'],
  hexe:['Giftmischerin des Nebelwalds','Poisoner of the Mistwood','Sie heilt die Fieber der Kinder','She heals the children’s fevers'],
  koloss:['Gebannt tief unter der Burg','Bound Deep Beneath the Castle','Er schmiedete die eigenen Ketten','He forged his own chains'],
  hauke:['Herr über die Schatten der Küste','Master of the Coastal Shadows','Das letzte Boot ist noch nicht fort','The last boat has not left yet'],
  gunnar:['Herr über den Bergpass','Master of the Mountain Pass','Er führt Familien über den Pass','He leads families across the pass'],
  bertold:['Uralter Schrecken des Moores','Ancient Terror of the Moor','Seine Laterne weist den Weg','His lantern shows the way'],
  tarek:['Immer einen Schritt voraus','Always One Step Ahead','Er bringt die Menschen in Sicherheit','He gets people to safety'],
  schattenpaar:['Der eine lügt, der andere schreit','One Lies, the Other Screams','Bruder und Schwester','Brother and sister'],
  hungerkoenigin:['Wo sie geht, wird Korn zu Staub','Where She Walks, Grain Turns to Dust','Eine Schüssel für jedes Haus','One bowl for every house'],
  kgghul:['Räuber der Gebeine von Kessel','Robber of Kessel’s Bones','Er gräbt jedem ein eigenes Grab','He digs each of them a grave'],
  kgwurm:['Zwanzig Beine und ein Weinen','Twenty Legs and a Wail','Neun Kinder an einem Seil','Nine children on one rope'],
  kgsack:['Er kommt, wenn die Kinder schlafen','He Comes When Children Sleep','Er holt seine Tochter heim','He is bringing his daughter home'],
  kgjaegerin:['Sie lauert den Rittern auf','She Lies in Wait for Knights','Siebzehn Leute haben zusammengelegt','Seventeen people chipped in'],
  lyra:['Sie weicht keinen Schritt','She Will Not Step Aside'],
  veit:['Abtrünniger des Sonnenordens','Deserter of the Sun Order'],
  kasimir:['Inquisitor der Kathedrale','Inquisitor of the Cathedral'],
  magnus:['Das Schwert des Ordens','Sword of the Order'],
  aurelian:['Stimme des ewigen Lichts','Voice of the Eternal Light'],
  benedikt:['Er glaubt jedes Wort, das er sagt','He Believes Every Word He Says'],
  ignacius:['Predigerin der Letzten Dämmerung','Preacher of the Last Dusk'],
  wulfhart:['Anführer der Wolfsritter','Leader of the Wolf Knights'],
  rittmeister:['Anführer der Schattenreiter','Leader of the Shadow Riders'],
  mondlose:['Herrin der echten Schatten','Mistress of the True Shadows'],
  runhild:['Kopfgeldjägerin des Ordens','Bounty Hunter of the Order'],
  grimbald:['Zucht und Recht der Sonnenburg','Law and Lash of the Sun Castle'],
  balduin:['Günstiger Hausrat, kaum gebraucht','Fine Household Goods, Barely Used'],
  torhauptmann:['Treuer Mann der Krone','Loyal Man of the Crown'],
  silbermeisterin:['Anführerin der Silbergilde','Leader of the Silver Guild'],
  vampirmeister:['Anführer der Weißdorngilde','Leader of the Hawthorn Guild'],
  kraehenkoenigin:['Mutter der Aaskrähen','Mother of the Carrion Crows'],
  aschwurm:['Dreißig Jahre Glut im Bauch','Thirty Years of Embers in Its Belly'],
  archivar:['Hüter der vermauerten Bücher','Keeper of the Walled-Up Books'],
  steinwaechter:['Seit tausend Jahren auf Posten','A Thousand Years at His Post'],
  minenwyrm:['Der Hunger in den Stollen','The Hunger in the Tunnels'],
  arenawyrm:['Champion der Arena','Champion of the Arena'],
  huegelkoenig:['Herrscher ohne Namen','Ruler Without a Name'],
  knochenbanner:['Die Toten marschieren weiter','The Dead March On'],
  dornmutter:['Ihre Wurzeln reichen tief','Her Roots Run Deep'],
  sternkoloss:['Wächter der Turmmitte','Guardian of the Middle Tower'],
  sturmkoenigin:['Herrin der Turmspitze','Lady of the Spire'],
  urdrache:['Älter als der erste Mensch','Older Than the First Human'],
  gkecho:['Hundert Stimmen, keine eigene','A Hundred Voices, None Its Own'],
  heimweh:['Was vierzig Kinder vermissen','What Forty Children Miss'],
  rattenkoenig:['Viele Leiber, ein Wille','Many Bodies, One Will'],
  kgkeiler:['Er mag Rüben und keine Zöllner','Likes Turnips, Hates Toll Collectors'],
  kgfaehr:['Elf stiegen ein, keiner stieg aus','Eleven Got On, No One Got Off'],
  kghirsch:['Älter als jedes Gebet','Older Than Any Prayer'],
  wvesper:['Der Nachtfalter von Kessel','The Night Moth of Kessel'],
  wilvar:['Der Sonnenlöwe der Kathedrale','The Sun Lion of the Cathedral'],
  wlinnar:['Der Bär unter dem Nebelwald','The Bear Beneath the Mistwood'],
  wmarun:['Die Flut vor der Möwenbucht','The Tide off Gull Bay'],
  wodrun:['Der Berg, der die Augen öffnet','The Mountain That Opens Its Eyes'],
  wysmera:['Aus Asche fängt alles neu an','From Ash, Everything Begins Again'],
  wrhovan:['Er kommt jede Nacht zurück','He Comes Back Every Night'],
  rwblut:['Jägerin des Rudels','Hunter of the Pack'],
  rwbleich:['Totenwache des Rudels','Deathwatch of the Pack'],
  rwkette:['Entkommen aus dem Zwinger','Escaped From the Kennels']
};
for(const l of Object.values(BOA_ZEILE))for(let i=0;i<l.length;i+=2)I18N_D[l[i]]=l[i+1];

/* ---------- Klang ---------- */
function boaTon(art,st=1){
  if(muted||!OPT.sfx)return;
  try{if(!audio()||AC.state!=='running')return;const c=AC.currentTime,V=VOL[OPT.sfx]*st;
    const ton=(w,P,d,v,ab=0)=>{const o=AC.createOscillator(),a=AC.createGain();o.type=w;P.forEach(([t,f],i)=>i?o.frequency.exponentialRampToValueAtTime(f,c+ab+t):o.frequency.setValueAtTime(f,c+ab));a.gain.setValueAtTime(.0001,c+ab);a.gain.linearRampToValueAtTime(v*V,c+ab+Math.min(.08,d*.2));a.gain.exponentialRampToValueAtTime(.0001,c+ab+d);o.connect(a).connect(AC.destination);o.start(c+ab);o.stop(c+ab+d+.02)};
    const rausch=(f0,f1,d,v,ab=0,Q=1)=>{if(!NZ)return;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),a=AC.createGain();s.buffer=NZ;s.loop=true;f.type='bandpass';f.Q.value=Q;f.frequency.setValueAtTime(f0,c+ab);f.frequency.exponentialRampToValueAtTime(f1,c+ab+d);a.gain.setValueAtTime(.0001,c+ab);a.gain.linearRampToValueAtTime(v*V,c+ab+d*.3);a.gain.exponentialRampToValueAtTime(.0001,c+ab+d);s.connect(f).connect(a).connect(AC.destination);s.start(c+ab,Math.random()*.5);s.stop(c+ab+d+.02)};
    ({schlag(){ton('sine',[[0,120],[.5,32]],.6,.3);rausch(500,90,.4,.3)},
      name(){ton('sine',[[0,90],[.7,30]],.8,.3);for(const f of[110,164.8,220,261.6])ton('sawtooth',[[0,f],[.9,f*.995]],.9,.035)},
      tritt(){ton('sine',[[0,85],[.16,38]],.2,.24);rausch(260,120,.12,.14)},
      bruell(){ton('sawtooth',[[0,70],[.25,130],[1.1,42]],1.15,.14);ton('square',[[0,47],[.3,88],[1.1,30]],1.1,.07);rausch(700,160,1.1,.3)},
      heul(){ton('triangle',[[0,240],[.45,560],[1,540],[1.7,300]],1.8,.15);ton('sine',[[0,243],[.5,566],[1,543],[1.7,296]],1.8,.08,.06)},
      schrei(){for(const t of[0,.2])ton('sawtooth',[[0,1150],[.17,560]],.2,.07,t);rausch(2600,1200,.4,.1)},
      wind(){rausch(300,900,1.5,.3,0,2)},
      kette(){for(let i=0;i<8;i++)ton('square',[[0,1500+i*137%700],[.05,900]],.07,.03,i*.07)},
      glocke(){for(const[f,v]of[[220,.14],[523,.07],[659,.05],[1108,.03]])ton('sine',[[0,f],[1.8,f*.998]],1.9,v)},
      licht(){for(const[i,f]of[523,659,784,1046].entries())ton('sine',[[0,f],[.9,f]],1,.05,i*.07)}}[art]||(()=>{}))();
  }catch(e){}}

/* ---------- Den Boss ins Bild bringen ---------- */
// e.boa gibt es nur während des Auftritts: weg (unsichtbar), a (Deckkraft), kl (nur über dieser Höhe sichtbar), gr (Größe), ton und ts (Farbe und Stärke des Schattenrisses)
const boaBoss=()=>B&&(B.en.find(x=>x.d.boss)||B.en[0]);
function boaDraussen(){const e=boaBoss();if(e)e.boa={weg:1};return e}
function boaRein(e){if(!e)return;delete e.boa;for(const k of['ox','oy','rot','cast','run','back','jit','flash'])e[k]=0;e.pose=null;e.tr=[]}
function boaFertig(){const e=boaBoss();boaRein(e);if(B){B.dimT=0;B.lbk=0;B.bname=null}}
// Vor dem Zeichnen des Bosses: Ausschnitt und Größe um die Füße. false = nicht zeichnen. drawBattle schließt mit g.restore()
function boaVor(e){const b=e.boa;if(b.weg)return false;g.save();if(b.kl!=null){g.beginPath();g.rect(-80,-200,W+160,200+b.kl);g.clip()}
  if(b.gr&&b.gr!==1){const[x,y]=eF(e);g.translate(x,y);g.scale(b.gr,b.gr);g.translate(-x,-y)}return true}
function boaHilfe(e,verkannt){
  const[x,y]=eF(e),[,my]=eC(e),k=gbKasten(e.lk),s=e.s,li=e.x+k.x*s,re=li+k.w*s,ob=e.y+k.y*s,c=BA_FARBE[e.id]||['#ff8a7a','#4a1020'];
  const z={x,y,my,li,re,ob,br:re-li,ho:y-ob,mx:(li+re)/2,c,verkannt,tot:0,
    w:ms=>new Promise(r=>sleep(ms).then(()=>z.tot||r())),
    an:(ms,fn,ease)=>new Promise(r=>anim(ms,(a,b)=>{if(!z.tot)fn(a,b)},ease).then(()=>z.tot||r())),
    da(){if(e.boa&&!z.tot){e.boa=null;e.ox=e.oy=e.rot=0;e.run=0}},
    // schreitet von der Seite heran
    async gehen(ms=900,von=-170,n=4,st=2){e.boa={a:1};e.run=1;let i=0;await z.an(ms,(q,l)=>{e.ox=von*(1-q);if(l*n>=i+1&&i<n){i++;if(st){shake(st,170);boaTon('tritt',Math.min(1,st/4));fxDust(x+e.ox,y)}}},EASE.l);z.da()},
    // stürzt von oben herab
    async fallen(ms=420,h=200,ox=0){e.boa={a:1};await z.an(ms,q=>{e.oy=-h*(1-q);e.ox=ox*(1-q)},EASE.i);z.da()},
    // steigt aus dem Boden
    async steigen(ms=1100,F=['#8a7050','#cbb89a','#5a4a3a']){const t=z.ho+10;e.boa={a:1,kl:y+3};e.oy=t;shake(4,ms*spdF());await z.an(ms,q=>{e.oy=t*(1-q);e.jit=now+50;if(Math.random()<.5)burst(rnd(x-z.br*.4,x+z.br*.4),y,2,F,{vmin:20,vmax:80,ang:-Math.PI/2,spread:1,g:220})},EASE.io);e.jit=0;z.da()},
    // kommt aus der Ferne näher, erst als Schattenriss
    async nah(ms=1000,von=.3,ton=c[1],oy=-26){e.boa={gr:von,ts:1,ton,a:1};await z.an(ms,q=>{if(!e.boa)return;e.boa.gr=von+(1-von)*q;e.boa.ts=1-ulK(q,.6,1);e.oy=oy*(1-q)},EASE.io);z.da()},
    // löst sich aus dem Dunkel: erst Umriss, dann Gestalt
    async schemen(ms=1100,ton=c[1]){e.boa={a:0,ts:1,ton};await z.an(ms,q=>{if(!e.boa)return;e.boa.a=ulK(q,0,.45);e.boa.ts=1-ulK(q,.6,1)},EASE.l);z.da()},
    // fliegt in einem Bogen heran
    async fliegen(ms=1000,vx=-200,vy=-120,wie=EASE.o){e.boa={a:1};await z.an(ms,(q,l)=>{e.ox=vx*(1-q);e.oy=vy*(1-q)+Math.sin(l*Math.PI)*14},wie);z.da()},
    async pose(p,ms=500){if(p==='cast')e.cast=1;else e.pose=p;await z.w(ms);e.cast=0;e.pose=null},
    // kommt mit Wucht auf
    wucht(st=11,F=['#8a7050','#cbb89a','#5a4a3a']){z.da();ulWelle(x,y,c[0],170,760);ulWucht(x,my,st,620,.12);ulTruemmer(x,y-4,20,F,.8);sfx('hit');boaTon('schlag');buzzL()},
    blitz(f='#ffffff',st=.7,ms=360){ulBlitz(ms,f,st);boaTon('schlag',.6)},
    // Bild hinter (h=1) oder vor der Bühne; k läuft von 0 bis 1
    bild:(ms,f,h=0,ab=0)=>ulBild(ms,q=>{g.save();f(q,ulA(q,.15,.25));g.restore()},h,ab),
    name(){if(!B||B.bname||z.tot)return;B.bname=boaName(e,verkannt);boaTon('name',verkannt?.35:1);if(!verkannt)buzzL()}};
  return z}

/* ---------- Ablauf ---------- */
async function bossIntro(pan){
  const e=boaBoss();if(!e)return;const b0=B,verkannt=!trueF(e.d)&&(!S.seal||unveil()),z=boaHilfe(e,verkannt),alt=new Set(B.eff),t0=T0();
  if(!e.boa)e.boa={weg:1};B.dimT=.5;
  // OK, Zurück oder ein Tipp ins Bild kürzt ab
  let raus;const weg=new Promise(r=>raus=()=>{if(T0()-t0<250||z.tot)return;z.tot=1;r('weg')}),h={on(a){if(a==='ok'||a==='cancel')raus()}},tipp=document.createElement('div');
  tipp.className='boatipp';tipp.addEventListener('click',raus);UI.prepend(tipp);if(pan)pan.style.pointerEvents='none';stack.push(h);
  const spiel=async()=>{
    if((B.lbk||0)<1)await z.an(260,q=>B.lbk=q,EASE.o);
    // Ein Fehler im Bild darf den Kampf nie aufhalten
    try{await(verkannt?boaMensch:BOA_SZENE[e.id]||boaMensch)(e,z)}catch(x){console.error(x)}
    z.da();e.cast=0;e.pose=null;z.name();await z.w(1500)};
  const wie=await Promise.race([weg,spiel()]);z.tot=1;
  const i=stack.indexOf(h);if(i>=0)stack.splice(i,1);tipp.remove();if(B!==b0||!B)return;
  if(wie==='weg'){B.eff=B.eff.filter(f=>alt.has(f));B.parts=[];B.shk=B.zm=null}
  boaRein(e);B.dimT=0;B.lbk=1;
  await anim(wie==='weg'?140:300,q=>{if(!B)return;B.lbk=1-q;if(B.bname)B.bname.out=q},EASE.i);
  if(!B)return;B.lbk=0;B.bname=null;if(pan){pan.style.opacity='';pan.style.pointerEvents=''}
}

/* ---------- Der Namenszug ---------- */
// „Hauptmann Veit“ wird zu kleinem „Hauptmann“ über großem „Veit“, „Jorin, der Schäfer“ zu großem „Jorin“ unter „der Schäfer“
function boaTeilen(n){let m=/^([^,]+),\s*(.+)$/.exec(n)||/^(\S+)\s(the\s.+)$/.exec(n);if(m)return[m[2][0].toUpperCase()+m[2].slice(1),m[1]];m=/^(\S+)\s(\S+)$/.exec(n)||/^((?:Der|Die|Das|The)\s\S+)\s(\S+)$/.exec(n);return m?[m[1],m[2]]:['',n]}
function boaName(e,verkannt){const[k,n]=boaTeilen(tr(eName(e))),l=BOA_ZEILE[e.id]||[];return{t0:T0(),k,n,sub:l.length?tr(verkannt&&l[2]?l[2]:l[0]):'',loc:tr(MAPS[S.map].name),c:BA_FARBE[e.id]||['#ffe07a','#4a1020'],still:verkannt}}
const BOA_FERN=26;// Höhe der schwarzen Balken
function drawBossBars(){
  if(!B.lbk)return;
  const h=Math.round(BOA_FERN*B.lbk),R=pcRand(),n=B.bname;g.fillStyle='#000';g.fillRect(-R,0,W+2*R,h);g.fillRect(-R,180-h,W+2*R,H-180+h);
  if(!n)return;
  const t=(now-n.t0)/spdF(),a=1-(n.out||0),c=n.still?['#f0ece0','#2a2830']:n.c;
  let px=n.still?28:38;Z.font=zTitel(px);const w0=Z.measureText(n.n).width;if(w0>288)px=px*288/w0;Z.font=zTitel(px);
  const w=Z.measureText(n.n).width,X=16-Math.round(R*.7),Y=n.k?204:200,auf=EASE.o(ulK(t,0,260));
  g.save();
  // Farbstrich hinter dem Namen, schlägt von links herein
  if(!n.still){const b=(X+w+54+R)*auf,v=g.createLinearGradient(-R,0,w+60,0);v.addColorStop(0,c[1]);v.addColorStop(.7,c[1]+'cc');v.addColorStop(1,c[1]+'00');g.globalAlpha=a;ulVieleck([[-R,Y-px*.78],[-R+b,Y-px*.78-5],[-R+b-16,Y+7],[-R,Y+9]],v)}
  g.globalAlpha=a;const l=(X+w+6+R)*EASE.o(ulK(t,200,620));g.fillStyle=c[0];g.fillRect(-R,Y+10,l,n.still?1:2);if(!n.still){g.fillStyle='#ffffff';g.fillRect(-R+l-3,Y+9,4,4)}
  g.restore();
  Z.save();Z.globalAlpha=a*EASE.o(ulK(t,120,480));zText(n.loc,W+R-10,h/2+1,9,'#c8bce8',{titel:1,al:'right',bl:'middle',rand:0});
  if(n.k)zText(n.k,X+1,Y-px*.86-1,14,c[0],{al:'left',rand:3,rc:'#0a0614'});
  Z.globalAlpha=a*ulK(t,480,800);if(n.sub)zText(n.sub,X+1+(1-EASE.o(ulK(t,480,860)))*18,Y+25,12,'#e8e0f4',{al:'left',rand:0});
  // Buchstabe für Buchstabe, jeder schlägt groß ein und wird klein
  const F=Z.createLinearGradient(0,-px*.75,0,4);F.addColorStop(0,'#ffffff');F.addColorStop(.45,n.still?'#ffffff':'#fff6d8');F.addColorStop(1,c[0]);
  if(n.still){Z.globalAlpha=a*ulK(t,0,600);zText(n.n,X,Y,px,'#f4f0e6',{titel:1,al:'left',rand:3})}
  else{const L=[...n.n],d=Math.min(42,420/L.length);Z.font=zTitel(px);const S_=L.map((_,i)=>Z.measureText(L.slice(0,i).join('')).width);
    L.forEach((b,i)=>{const q=ulK(t,60+i*d,260+i*d);if(q<=0)return;const f=1+1.5*(1-EASE.o(q));Z.save();Z.globalAlpha=a*q;Z.font=zTitel(px);const m=Z.measureText(b).width/2;Z.translate(X+S_[i]+m,Y-px*.3);Z.scale(f,f);Z.translate(-m,px*.3);const gl=ulK(t,760+i*d,820+i*d)*(1-ulK(t,860+i*d,980+i*d));zText(b,0,0,px,gl>.4?'#ffffff':F,{titel:1,al:'left',rand:5,rc:'#0a0614'});Z.restore()})}
  Z.restore();
}

/* ---------- Bausteine ---------- */
const BOA_NEBEL=['#1a1030','#3a2a5a','#6a5a9a'],BOA_ERDE=['#8a7050','#cbb89a','#5a4a3a'],BOA_FELS=['#6a6470','#a8a0a8','#3a343c'],BOA_EIS=['#ffffff','#a8e4ff','#4a9ad8'];
// Glühende Augenpaare im Dunkel. P: [x,y,Abstand]
const boaAugen=(z,P,ms,col='#ff3a5c',ab=0)=>P.forEach(([x,y,d=5],i)=>z.bild(ms,(k,a)=>{if(Math.sin(now/170+i*2.3)>.94)return;tkSchein(x+d/2,y+1,9,col,a*.5);g.globalAlpha=a;for(const X of[x,x+d]){g.fillStyle=col;g.fillRect(X-1,y,3,2);g.fillStyle='#ffffff';g.fillRect(X,y,1,1)}},0,ab+i*70));
// Himmelsbild hinter allen Figuren, nur ein dunkler Schleier und was darin steht
const boaHimmel=(z,ms,col,st,f)=>z.bild(ms,(k,a)=>{g.globalAlpha=a*st;const v=g.createLinearGradient(0,0,0,110);v.addColorStop(0,col);v.addColorStop(1,col+'00');g.fillStyle=v;g.fillRect(-60,-60,W+120,170);g.globalAlpha=a;f&&f(k,a)},1);
// Teilchen treiben durchs Bild: vx, vy je Sekunde
const boaTreiben=(z,ms,n,F,vx,vy,gr=2,lang=0,h=0)=>{const P=tkRnd(n,()=>[rnd(-70,W+70),rnd(-10,180),rnd(.6,1.5),pick(F),rnd(0,6)]),b=W+140;z.bild(ms,(k,a)=>{const t=k*ms/1000;for(const[x,y,v,c,p]of P){const X=((x+70+vx*v*t)%b+b)%b-70,Y=((y+20+vy*v*t+Math.sin(t*3+p)*4)%200+200)%200-20;g.globalAlpha=a*.8;g.fillStyle=c;if(lang)g.fillRect(X,Y,lang*v,1);else g.fillRect(X,Y,gr,gr)}},h)};
// Lichtkegel von oben
const boaKegel=(z,x,y,b,col,ms)=>z.bild(ms,(k,a)=>{g.globalCompositeOperation='lighter';for(const[f,q]of[[1,.18],[.6,.2]]){g.globalAlpha=a*q;ulVieleck([[x-b*.2*f,-20],[x+b*.2*f,-20],[x+b*f,y],[x-b*f,y]],col)}g.globalAlpha=a*.3;g.fillStyle=col;g.beginPath();g.ellipse(x,y,b,b*.22,0,0,7);g.fill()});
// Welle aus Wasser, die von links über den Boden rollt
const boaWoge=(z,ms,h,F=['#0e3a66','#2a72b0','#5ab0e0'])=>{const T=tkRnd(26,()=>[rnd(-60,24),rnd(.55,1.15),rnd(1,2.6),rnd(0,6)]);z.bild(ms,k=>{const X=-90+k*(W+260),al=1-ulK(k,.8,1),kamm=(q,d)=>{g.beginPath();g.moveTo(X-190,184);for(let i=0;i<=24;i++){const u=i/24;g.lineTo(X-190+u*190-d,174-h*q*Math.sin(u*Math.PI*.5)**2*(1+.04*Math.sin(i*1.3+now/90)))}g.quadraticCurveTo(X+26-d,174-h*q*.96,X+22-d,174-h*q*.62);g.quadraticCurveTo(X-20-d,174-h*q*.6,X-22-d,174-h*.24);g.quadraticCurveTo(X-20-d,176,X+8-d,184)};
  g.globalAlpha=al*.94;for(const[q,d,c]of[[1,0,F[0]],[.84,14,F[1]],[.58,34,F[2]]]){kamm(q,d);g.fillStyle=c;g.fill()}
  // Schaum auf dem Kamm, Gischt davor
  g.lineCap='round';g.strokeStyle='#e8fbff';g.lineWidth=4;g.beginPath();for(let i=11;i<=24;i++){const u=i/24,Y=174-h*Math.sin(u*Math.PI*.5)**2*(1+.04*Math.sin(i*1.3+now/90));i>11?g.lineTo(X-190+u*190,Y):g.moveTo(X-190+u*190,Y)}g.quadraticCurveTo(X+26,174-h*.96,X+22,174-h*.62);g.stroke();
  for(const[x,y,q,p]of T)ulKreis(X+x+Math.sin(now/90+p)*4,174-h*y+Math.cos(now/110+p)*5,q,'#ffffff',al*.9);for(let i=0;i<7;i++)ulKreis(X-26+i*7,176+i%2*3,7,'#e8fbff',al*.9)})};
// Schriftzeichen, Blätter oder Zettel kreisen um einen Punkt und ziehen sich zusammen
const boaWirbel=(z,x,y,r,n,ms,mal,h=0)=>{const P=tkRnd(n,i=>[i/n*6.283,rnd(.6,1.1),rnd(-26,26),rnd(0,6)]);z.bild(ms,(k,a)=>{for(const[w,d,o,p]of P){const q=w+k*7,R=r*d*(1.5-k*1.1);g.save();g.globalAlpha=a;g.translate(x+Math.cos(q)*R,y+o*(1.3-k)+Math.sin(q)*R*.35);g.rotate(p+k*5);mal(p);g.restore()}},h)};
const boaZettel=(c='#e8dcb8')=>()=>{g.fillStyle=c;g.fillRect(-4,-5,8,10);g.fillStyle='#5a4a3a';for(let i=0;i<3;i++)g.fillRect(-2,-3+i*2.5,4,1)};
const boaBlatt=(...F)=>p=>{ulVieleck([[-4,0],[0,-2.4],[5,0],[0,2.4]],F[Math.floor(p*3)%F.length])};
// Reihe aus Schattengestalten am Horizont
const boaReihe=(z,ms,n,mal)=>z.bild(ms,(k,a)=>{for(let i=0;i<n;i++)mal(i,k,a)},1);

/* ---------- Ohne Siegel: ein Mensch tritt heran ---------- */
// Kein Getöse. Was er bei sich hat, sieht man: [Lichtschein, Teilchen, Richtung]
const BOA_MENSCH={hirte:[0,['#ffffff','#e8e0d0'],[8,6]],hexe:[0,['#8ad07a','#e8d06a'],[-20,14]],koloss:['#ff9a40',['#ffb040','#ff6a1a'],[4,-26]],hauke:[0,['#c8f0ff','#8ac8e8'],[-40,4]],gunnar:[0,['#ffffff','#d8f0ff'],[-60,26]],bertold:['#ffd870',['#ffe9a0'],[6,-8]],tarek:[0,['#cbb89a'],[-24,2]],schattenpaar:['#ffc860',['#ffe9a0'],[4,-10]],hungerkoenigin:[0,['#f0d070','#e8b840'],[-6,16]],kgghul:[0,['#a8a0b0'],[-12,4]],kgwurm:[0,['#ffffff','#d8f0ff'],[-50,24]],kgsack:[0,['#e8d0a0'],[-10,6]],kgjaegerin:[0,['#c8a060','#8a9a4a'],[-22,14]]};
async function boaMensch(e,z){
  const[l,F,v]=BOA_MENSCH[e.id]||[];B.dimT=.3;if(F)boaTreiben(z,4600,16,F,v[0],v[1],1);
  if(l)z.bild(4400,(k,a)=>tkSchein(z.x+(e.ox||0)+10,z.my,46+Math.sin(now/130)*2,l,a*.5),0);
  await z.gehen(1500,-150,0,0);await z.w(260);if(z.verkannt)z.name();await z.w(300)}

/* ---------- Die Auftritte ---------- */
const BOA_SZENE={
  // Die Herde öffnet die Augen, erst dann der Hirte
  async hirte(e,z){boaHimmel(z,3800,'#2a0a3c',.8,(k,a)=>ulMond(250,38,20,a,['#ff7a8a','#d04a66','#ff4a6a']));boaAugen(z,[[18,96],[44,106],[150,98],[166,112],[30,124],[140,128]],2600);await z.w(620);tkWolke(z.x,z.y-8,46,BOA_NEBEL,1700,12);await z.schemen(900,'#12061e');z.wucht(9,['#1a0a28','#4b206b','#c060ff']);z.name();await z.pose('cast',520)},
  // Grüner Nebel quillt, Ranken teilen sich, sie steht dahinter
  async hexe(e,z){for(const[i,d]of[-46,0,46].entries())tkWolke(z.x+d,z.y-14,40,['#0e2a14','#2c5a34','#7ac06a'],2400,9,i*120);boaWirbel(z,z.x,z.my,64,16,1900,boaBlatt('#4a8a3a','#8ad07a','#c8e06a'));boaTon('wind');await z.w(360);for(const[a,k]of[[-34,-.7],[34,.7],[-20,-.4],[20,.4]])baRanke(z.x+a,z.y+4,72,k,10,['#0c180a','#2c5424','#6aa85a','#d8f0a0'],1700,0,1);await z.schemen(1050,'#0a200e');z.blitz('#a8ff8a',.35);z.name();await z.pose('cast',500)},
  // Federn aus Licht fallen, sie stellt sich in den Weg
  async lyra(e,z){boaKegel(z,z.x,z.y,34,'#ffe9a0',3600);ulFedern('#fff4d0',30,3200);await z.gehen(950,-120,3,0);z.bild(2200,k=>ulFluegel(z.x,z.my-6,70,EASE.o(ulK(k,.03,.35)),'#ffd070',ulA(k,.1,.4)),1);boaTon('licht');e.flash=now+90;z.name();await z.pose('cast',620)},
  // Ketten spannen sich, reißen eine nach der anderen
  async koloss(e,z){const K=[[-70,20,-26],[90,14,26],[-60,150,-20],[70,158,20]];z.bild(1750,(k,a)=>{K.forEach(([x,y,d],i)=>{const r=ulK(k,.42+i*.12,.6+i*.12);g.globalAlpha=1-r;baKette(z.x+x*(1+r),y,z.x+d*(1+r),z.my+(r?r*40:Math.sin(now/40+i)*2),r*20,'#ff9a50')})});await z.schemen(720,'#1c0a06');for(let i=0;i<4;i++){const[x,,d]=K[i];boaTon('kette',.7);shake(3+i*2,200);burst(z.x+d,z.my,12,['#ffe07a','#ff8a40','#d0d4e0'],{vmax:150,g:200});e.jit=now+120;await z.w(210)}z.wucht(12,['#8a8c98','#ff8a40','#3a3a44']);boaTon('bruell',.7);z.name();await z.pose('strike',420)},
  // Eine Woge trägt ihn heran, der Anker fällt
  async hauke(e,z){boaTreiben(z,3000,40,['#c8f0ff','#8ad8ff'],-150,120,2);boaWoge(z,1500,86);boaTon('wind',1.2);await z.w(420);await z.gehen(480,-190,1,0);tkSplitter(z.x,z.y-8,20,['#8ad8ff','#ffffff','#3a8ac8']);z.bild(420,k=>{const Y=z.y-160*(1-EASE.i(ulK(k,0,.7)));g.globalAlpha=1-ulK(k,.8,1);for(const c of['#1c2a3a','#a8b8c8']){g.strokeStyle=c;g.lineWidth=c==='#1c2a3a'?7:3.6;g.beginPath();g.moveTo(z.re+16,Y-40);g.lineTo(z.re+16,Y);g.moveTo(z.re+2,Y-12);g.quadraticCurveTo(z.re+16,Y+8,z.re+30,Y-12);g.moveTo(z.re+8,Y-32);g.lineTo(z.re+24,Y-32);g.stroke()}});await z.w(300);z.wucht(13,['#8ad8ff','#ffffff','#5a6a7a']);z.name();await z.w(300)},
  // Schneesturm, ein Eisblock wächst und springt auf
  async gunnar(e,z){boaTreiben(z,3600,70,BOA_EIS,-240,60,2,7);boaTon('wind',1.4);await z.w(320);tkEis(z.x,z.y,2.5,1500,9);await z.w(260);e.boa={a:1,ts:1,ton:'#bfe8ff'};await z.an(780,q=>{if(e.boa)e.boa.ts=1-q*.5;e.jit=q>.6?now+40:0},EASE.l);z.da();tkSplitter(z.x,z.my,46,BOA_EIS,1.5);z.wucht(13,BOA_EIS);boaTon('bruell',.8);z.name();await z.pose('strike',420)},
  // Irrlichter sammeln sich, eine Laterne geht an
  async bertold(e,z){const P=tkRnd(9,i=>[rnd(0,W),rnd(60,140),i]);z.bild(1700,(k,a)=>{const q=EASE.i(ulK(k,.35,.85));for(const[X,Y,i]of P){const x=X+(z.re-6-X)*q+Math.sin(now/300+i)*6,y=Y+(z.my-Y)*q+Math.cos(now/260+i*2)*4;tkSchein(x,y,15,'#8aff5a',a*.7);ulKreis(x,y,2,'#f0ffd0',a)}});tkWolke(z.x,z.y,60,['#142010','#3a4a20','#7a9a4a'],2600,12);await z.w(900);z.blitz('#d0ff8a',.4);boaTon('glocke',.6);await z.steigen(850,['#3a4a20','#5a6a30','#1c2410']);z.bild(2200,(k,a)=>tkSchein(z.re-6,z.my,44+Math.sin(now/80)*3,'#b8ff6a',a*.7));z.wucht(8,['#3a4a20','#7a9a4a']);z.name();await z.w(320)},
  // Hundert Krähen kreisen und werden zu einer
  async kraehenkoenigin(e,z){const P=tkRnd(26,i=>[i/26*6.283,rnd(.5,1.2),rnd(-30,30),rnd(1,1.9)]);boaHimmel(z,3300,'#1a0820',.8);boaTon('schrei');z.bild(1300,k=>{for(const[w,d,o,s]of P){const q=w+k*8,R=150*d*(1-EASE.i(k)*.92);g.globalAlpha=1;baKraehe(z.mx+Math.cos(q)*R,z.my+o*(1-k)+Math.sin(q)*R*.4,s,now/50+w)}});await z.w(1080);boaTon('schrei',1.3);e.boa={a:1,ts:1,ton:'#0c0812',gr:.4};await z.an(260,q=>{if(e.boa){e.boa.gr=.4+.6*q;e.boa.ts=1-q}});z.wucht(12,['#0c0812','#241a30','#8a5a9a']);ulFedern('#3a2a4a',34,2000);z.name();await z.pose('cast',520)},
  // Die Erde glüht auf, er bricht durch
  async aschwurm(e,z){ulRisse(z.x,z.y,2600,'#ff6a1a',12,150);shake(5,900*spdF());boaTreiben(z,3400,40,['#ff8420','#ffc83a','#6a2414'],10,-60);await z.w(760);for(const d of[-34,34,0])tkFeuer(z.x+d,z.y+4,16,74,1100);z.blitz('#ffb060',.6);boaTon('bruell');await z.steigen(520,['#ff8420','#ffe88a','#3a1810']);z.wucht(15,['#ff8420','#ffe88a','#3a1810']);z.name();await z.pose('strike',460)},
  // Seiten wirbeln aus den Regalen und setzen ihn zusammen
  async archivar(e,z){z.bild(2600,(k,a)=>{for(const[i,x]of[z.x-30,z.x+30].entries()){tkSchein(x,z.y-92,24,'#8adcff',a*.6);ulFlamme(x,z.y-88,4,12+Math.sin(now/70+i)*2,['#2a68b0','#8adcff','#ffffff'],i)}},1);boaWirbel(z,z.mx,z.my,92,34,1500,boaZettel());boaTon('wind');await z.w(700);await z.schemen(800,'#1a1236');boaWirbel(z,z.mx,z.my,50,12,2200,boaZettel('#c8b8ff'),1);z.blitz('#c8b8ff',.35);boaTon('glocke',.8);shake(6,400);z.name();await z.pose('cast',520)},
  // Erst der Schatten der Flügel, dann der ganze Drache
  async urdrache(e,z){boaHimmel(z,4200,'#5a0c08',.85);z.bild(760,k=>{const X=-120+k*560;g.globalAlpha=.8;ulVieleck([[X+60,46],[X+20,40],[X-40,20+Math.sin(k*12)*16],[X-10,48],[X-60,52],[X-14,58],[X-46,92-Math.sin(k*12)*16],[X+22,60]],'#14040a')});boaTon('wind',1.4);shake(3,700);await z.w(760);await z.fliegen(620,60,-230,EASE.i);z.wucht(18,['#5a3428','#ff8420','#a88460']);ulRisse(z.x,z.y,2600,'#ff6a1a',13,170);baSteinschlag([[30,150,6,0],[210,120,5,120],[280,160,7,60],[60,110,4,200]],700);await z.w(340);boaTon('bruell',1.3);shake(12,900);for(const[a,b]of[[-40,1],[46,1.2],[0,.8]])tkFeuer(z.x+a,z.y+6,18*b,84*b,1500);ulBlitz(700,'#ff9a40',.45);z.name();await z.pose('cast',700)},
  // Felsen rollen zusammen und türmen sich auf
  async steinwaechter(e,z){const P=tkRnd(16,i=>[i%2?-60:W+60,rnd(90,150),rnd(5,11),z.li+rnd(.2,.8)*z.br,z.ob+rnd(.15,.95)*z.ho]);z.bild(1150,k=>{const q=EASE.io(ulK(k,0,.85));g.globalAlpha=1;for(const[a,b,r,c,d]of P)baBrocken(a+(c-a)*q,b+(d-b)*q-Math.sin(q*Math.PI)*22,r,q*12,['#1a140c','#5a5440','#948a64','#c8c08a'])});for(let i=0;i<4;i++){shake(4+i,240);boaTon('tritt',.7+i*.2);await z.w(250)}e.boa={a:1,ts:1,ton:'#5a5440'};z.wucht(14,['#948a64','#5a5440','#8ab060']);e.boa={a:1,ts:1,ton:'#5a5440'};await z.an(420,q=>{if(e.boa)e.boa.ts=1-q});z.da();e.flash=now+80;tkRing(z.x,z.my,80,'#ffd070',700);boaTon('bruell',.7);z.name();await z.pose('strike',380)},
  // Es bohrt sich durch die Wand, Kristalle splittern
  async minenwyrm(e,z){for(let i=0;i<3;i++){shake(4+i*3,260);boaTon('tritt',.8+i*.2);baSteinschlag([[60+i*70,120+i*8,4,0],[110+i*50,150,3,60]],460);await z.w(300)}tkKnall(z.li-6,z.my,54,['#e8ffff','#7af0ff','#5a5468','#2a2430'],760);tkSplitter(z.li,z.my,34,['#7af0ff','#ffffff','#6a6478'],1.5);z.blitz('#a8f4ff',.45);await z.gehen(300,-150,1,0);z.wucht(14,['#7af0ff','#6a6478','#3a343c']);boaTon('bruell');z.name();await z.pose('strike',420)},
  // Grüne Feuer im Kreis, die Toten knien, der König steht auf
  async huegelkoenig(e,z){z.bild(3300,(k,a)=>{for(let i=0;i<6;i++){const w=i/6*6.283+.5,q=ulK(k,i*.05,i*.05+.06);if(!q)continue;const x=z.x+Math.cos(w)*78,y=z.y-6+Math.sin(w)*20;tkSchein(x,y-8,22,'#4ae0a0',a*.6*q);g.globalAlpha=a*q;ulFlamme(x,y,5,20,['#14604c','#4ae0a0','#e0fff0'],i)}},1);boaTon('glocke');await z.w(900);await z.steigen(1050,['#4aa888','#5a4a3a','#e8d08a']);z.wucht(10,['#e8d08a','#4ae0a0','#5a4a3a']);z.name();await z.pose('cast',480)},
  // Drei Schnitte im Dunkeln, dann erst sieht man, wer sie geführt hat
  async tarek(e,z){B.dimT=1;for(const[i,w]of[[0,-.5],[1,.55],[2,-.1]]){ulSchnitt(z.x+20,z.my,w,'#a8b8ff',5,340);boaTon('tritt',.7);await z.w(170)}for(let i=0;i<3;i++){const x=z.x+[-70,60,0][i];e.boa={a:.75,ts:1,ton:'#1a1030'};e.ox=x-z.x;await z.w(90)}z.da();z.blitz('#dce8ff',.5);z.wucht(7,['#2c3a68','#dce8ff']);z.name();await z.pose('strike',460)},
  // Er kommt ohne Eile und wirft den Ordensmantel hin
  async veit(e,z){boaTreiben(z,3400,18,['#ff9a5a','#5a4a3a'],-30,-14,1);await z.gehen(1100,-170,5,3);e.pose='wind';await z.w(280);z.bild(620,k=>{g.globalAlpha=1-ulK(k,.7,1);g.translate(z.x-10-k*60,z.my-10+k*k*56);g.rotate(-k*2);ulVieleck([[-14,-12],[10,-15],[16,6],[4,14],[-12,10]],'#8a2418');ulVieleck([[-6,-6],[5,-8],[6,3],[-4,5]],'#e0a92c')});ulSchnitt(z.x+14,z.my,-.45,'#ff9a5a',5);z.wucht(8);z.name();await z.pose('strike',420)},
  // Marschtritt aus der Ferne, das Banner geht hoch
  async knochenbanner(e,z){boaReihe(z,2500,7,(i,k,a)=>{g.globalAlpha=a*.75;baGerippe(-70+i*34+k*150,96+i%2*4,1,now/110+i,'#5aa890')});for(let i=0;i<4;i++){boaTon('tritt',.8);shake(3,140);await z.w(190)}await z.steigen(800,['#c8bc9a','#4ae0a0','#3a343c']);z.bild(1700,(k,a)=>{const q=EASE.o(ulK(k,0,.25));g.globalAlpha=a;tkSchein(z.x,z.ob,70*q,'#4ae0a0',a*.5)},1);z.wucht(9,['#c8bc9a','#ffffff','#4ae0a0']);z.name();await z.pose('strike',420)},
  // Eine Feuersäule, aus der er unversehrt tritt
  async kasimir(e,z){boaTon('glocke');z.bild(700,k=>tkSchein(z.x,z.y,30+k*50,'#ffb040',k*.9));await z.w(520);ulSaeule(z.x,z.y,42,'#ffd060','#ff6a1a',1300);for(const d of[-26,26,-12,12])tkFeuer(z.x+d,z.y+3,11,58,1500);boaTon('bruell',.6);await z.w(240);await z.schemen(720,'#fff0a0');z.wucht(10,['#ffb040','#ffe88a','#8a2408']);z.name();await z.pose('cast',480)},
  // Dornen von allen Seiten, eine Blüte öffnet sich
  async dornmutter(e,z){const F=['#14060e','#4a1c3a','#8a4a5a','#ffb0b8'];for(let i=0;i<10;i++){const x=10+i*22;baRanke(x,z.y+8+i%3*6,rnd(40,82),(i-4.5)*-.13,11,F,2300-i*40,i*60,i%2)}shake(4,900);boaTon('wind');await z.w(620);await z.steigen(850,['#4a1c3a','#d01c48','#3a5a2a']);boaWirbel(z,z.mx,z.my,60,20,1900,boaBlatt('#d01c48','#ff6a88','#7a1030'));z.wucht(12,['#d01c48','#4a1c3a','#3a5a2a']);z.name();await z.pose('cast',420)},
  // Die Sterne ziehen sich zu einem Bild, das Bild stürzt herab
  async sternkoloss(e,z){const P=tkRnd(9,i=>[z.li+z.br*(.1+.8*(i*.37%1)),z.ob+z.ho*(.05+.85*(i*.61%1)),rnd(-60,W+60),rnd(-20,70)]);boaHimmel(z,3500,'#0c0a3c',.95,(k,a)=>ulSternhimmel(a));boaTon('licht');z.bild(1300,k=>{const q=EASE.io(ulK(k,.05,.7));g.globalCompositeOperation='lighter';const L=P.map(([a,b,c,d])=>[c+(a-c)*q,d+(b-70-d)*q]);g.strokeStyle='#8a9aff';g.lineWidth=1;g.globalAlpha=ulK(k,.4,.8);g.beginPath();L.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();for(const[x,y]of L){tkSchein(x,y,9,'#cfe0ff',.8);ulKreis(x,y,1.8,'#ffffff')}});await z.w(1150);await z.fallen(300,210);z.wucht(17,['#cfe0ff','#ffc83a','#3a3a90']);ulRisse(z.x,z.y,1900,'#8a9aff',11,130);z.name();await z.w(420)},
  // Der Himmel dreht sich, drei Blitze, beim vierten ist sie da
  async sturmkoenigin(e,z){boaHimmel(z,4200,'#0a1240',.95,(k,a)=>baWolken('#4a5aa0',a,9,12,6));boaTreiben(z,3800,60,['#8ab8e8','#c8e8ff'],-160,260,1,0);boaTon('wind',1.3);for(const x of[40,270,170]){baStrahl(x+20,-30,x,rnd(100,130),'#8ae8ff',360);ulBlitz(200,'#c8f4ff',.35);boaTon('schlag',.6);shake(4,180);await z.w(300)}baStrahl(z.x+10,-40,z.x,z.y,'#a8f8ff',620,0,6);z.blitz('#ffffff',.95,520);await z.w(60);e.boa={a:1,ts:1,ton:'#ffffff'};await z.an(420,q=>{if(e.boa)e.boa.ts=1-q;e.oy=-30*(1-q)});z.wucht(15,['#a8f8ff','#ffffff','#3a70ff']);tkBlitz(z.x-60,40,z.li-30,z.y,'#8ae8ff',500);tkBlitz(z.x+60,40,z.re+20,z.y,'#8ae8ff',500);z.name();await z.pose('cast',640)},
  // Das Gitter geht hoch, die Menge tobt, er reißt an den Ketten
  async arenawyrm(e,z){z.bild(1900,k=>{const q=EASE.io(ulK(k,.18,.5)),a=1-ulK(k,.8,1);g.globalAlpha=a;for(let i=0;i<9;i++){g.fillStyle='#14101a';g.fillRect(z.li-14+i*(z.br+28)/8-2,-40-q*150,6,z.y+42);g.fillStyle='#7a7e90';g.fillRect(z.li-14+i*(z.br+28)/8-1,-40-q*150,2,z.y+42)}for(let j=0;j<5;j++){g.fillStyle='#4a4c5a';g.fillRect(z.li-16,j*28-10-q*150,z.br+34,3)}});boaTreiben(z,3200,34,['#ff6a4a','#ffe07a','#8ad0ff','#ffffff'],14,50);e.boa={a:1,ts:1,ton:'#14080a'};boaTon('kette');await z.w(480);await z.an(620,q=>{if(e.boa)e.boa.ts=1-q},EASE.l);e.pose='strike';await z.an(240,q=>{e.ox=26*Math.sin(q*Math.PI)});z.bild(700,k=>{g.globalAlpha=1-k;baKette(z.li-60,z.y-10,z.x-20,z.my,10*(1-k))});boaTon('kette');z.wucht(14);boaTon('bruell',1.1);tkFeuer(z.re-4,z.my,12,34,700);z.name();await z.w(420)},
  // Schwere Schritte, Banner links und rechts, das Schwert fährt in den Boden
  async magnus(e,z){z.bild(3700,(k,a)=>{const q=EASE.o(ulK(k,0,.2));g.globalAlpha=a;for(const[i,x]of[34,186].entries()){const X=x+Math.sin(now/300+i)*2,h=q*72;g.fillStyle='#3a2a1a';g.fillRect(x-14,12,30,3);ulVieleck([[x-12,15],[x+12,15],[X+12,15+h],[X,8+h],[X-12,15+h]],'#7a1424');ulKreis(x,15+h*.42,6,'#e0a92c',a);ulKreis(x,15+h*.42,3,'#7a1424',a)}},1);await z.gehen(1350,-180,5,6);e.pose='wind';await z.w(320);z.wucht(14,['#cbb89a','#ffe07a','#7a1424']);ulRisse(z.x+18,z.y,1700,'#ffe07a',9,120);z.name();await z.pose('strike',520)},
  // Goldenes Licht aus den Fenstern sammelt sich, in der Mitte bleibt ein schwarzer Fleck
  async aurelian(e,z){boaTon('glocke',1.2);boaHimmel(z,4200,'#5a3408',.6,(k,a)=>{g.globalCompositeOperation='lighter';for(let i=0;i<6;i++){g.globalAlpha=a*.16;ulVieleck([[i*62-6,-20],[i*62+20,-20],[z.x+16,z.y],[z.x-16,z.y]],'#ffd070')}});z.bild(3400,(k,a)=>ulSonne(z.x,z.my-6,26*EASE.o(ulK(k,.1,.5)),a*.9),1);ulFedern('#ffe9a0',22,3000);await z.w(620);e.boa={a:0,ts:1,ton:'#fffbe0'};await z.an(1000,q=>{e.oy=-46*(1-q);if(e.boa){e.boa.a=ulK(q,0,.4);e.boa.ts=1-ulK(q,.5,1)}});z.da();boaTon('licht');z.bild(900,k=>{tkSchein(z.x,z.my,40*(1-k),'#ff2a4a',Math.sin(k*Math.PI)*.8)});z.wucht(10,['#ffe07a','#ffffff','#ff5a70']);ulBannkreis(z.x,z.y,64,'#ffd060',2200,8);z.name();await z.pose('cast',640)},
  // Der Mond erlischt, Seelenlichter folgen ihr
  async mondlose(e,z){B.dimT=1;boaHimmel(z,4600,'#08041c',.95,(k,a)=>{ulSternhimmel(a*.6);const q=ulK(k,.08,.3);ulMond(236,40,24,a*(1-q),['#f0ecff','#c8c0ea','#a8b0ff']);if(q)baSchwarzmond(236,40,24,a*q,'#6a5ab8','#e8e0ff')});const P=tkRnd(9,i=>[rnd(-1,1),rnd(0,1),i]);z.bild(4200,(k,a)=>{for(const[d,h,i]of P)ulGeist(z.x+d*96,z.y-4-h*16,1+i%2,i,a*ulK(k,.1+h*.2,.35+h*.2))},1);boaTon('wind',.8);await z.w(1050);tkWolke(z.x,z.y,58,['#0a0618','#2c1c60','#6a5ab8'],2200,12);e.boa={a:0,ts:1,ton:'#e0dcff'};await z.an(1250,q=>{e.oy=-18*(1-q);if(e.boa){e.boa.a=q;e.boa.ts=1-ulK(q,.45,1)}},EASE.io);z.da();boaTon('glocke',.7);tkRing(z.x,z.my,110,'#c8c0ff',1100);z.name();await z.w(500)},
  // Geheul, dann jagt das Rudel vorbei und er springt aus dem Staub
  async wulfhart(e,z){boaTon('heul');boaHimmel(z,3400,'#1c2034',.7,(k,a)=>ulMond(248,36,18,a,['#f4f8ff','#c8d4e8','#a8b8d8']));boaAugen(z,[[24,98],[60,92],[150,96],[176,104]],1300,'#ffc050');await z.w(820);for(let i=0;i<4;i++)z.bild(820,k=>{g.translate(-50+k*(W+110),108+i%2*34+i*5);g.scale(-1,1);kfWolf(0,0,1.15,now/60+i*1.6,1,['#8a9ac8','#2a3048','#5a6a8a'])},0,i*130);for(let i=0;i<4;i++){boaTon('tritt');shake(4,140);await z.w(110)}await z.fliegen(420,-190,-50,EASE.i);z.wucht(13,['#cbb89a','#8a7050','#e8ecf4']);boaTon('bruell',.6);z.name();await z.pose('strike',460)},
  // Zwölf Kerzen, eine nach der anderen
  async benedikt(e,z){z.bild(3700,(k,a)=>{for(let i=0;i<12;i++){const w=i/12*6.283-1.57,x=z.x+Math.cos(w)*58,y=z.y-2+Math.sin(w)*17,q=ulK(k,i*.024,i*.024+.03);g.globalAlpha=a;g.fillStyle='#f4ead0';g.fillRect(Math.round(x)-1,Math.round(y)-9,3,9);if(q){tkSchein(x,y-12,13,'#ffc850',a*.7*q);ulFlamme(x,y-9,2.4,7,['#ff9a20','#ffe07a','#ffffff'],i)}}},1);for(let i=0;i<4;i++){boaTon('licht',.3);await z.w(210)}await z.gehen(820,-110,3,0);boaKegel(z,z.x,z.y,30,'#ffe07a',2400);boaTon('glocke');e.flash=now+70;z.name();await z.pose('cast',560)},
  // Die Sonne wird schwarz, Kerzen brennen verkehrt, sie tritt aus dem Kranz
  async ignacius(e,z){B.dimT=.9;boaHimmel(z,4000,'#1c0a30',.95,(k,a)=>{const q=ulK(k,.05,.3);ulSonne(z.x+4,60,22,a*(1-q)*.9);if(q)baSchwarzmond(z.x+4,60,24,a*q,'#ff4a6a','#ffc0c8')});boaTon('glocke',.8);await z.w(920);baNacht(z.x,z.y,34,'#ff4a6a',1100);await z.w(160);await z.schemen(760,'#1a0a2c');boaTreiben(z,2200,26,['#ff4a6a','#7a40c8','#ffb0c0'],10,-40);z.wucht(8,['#ff4a6a','#7a40c8','#140a24']);z.name();await z.pose('cast',560)},
  // Hufe im Frost, die Schwadron am Horizont, einer reitet voraus
  async rittmeister(e,z){boaHimmel(z,3800,'#0a1434',.9,(k,a)=>ulMond(60,36,18,a,['#e8ffff','#a8c8e8','#8adcff']));boaTreiben(z,3600,40,BOA_EIS,-90,30,1,4);boaReihe(z,3200,5,(i,k,a)=>{const x=30+i*58,y=93-Math.abs(Math.sin(now/130+i))*2;g.globalAlpha=a*.85;ulVieleck([[x-14,y],[x-12,y-12],[x-20,y-20],[x-15,y-23],[x-8,y-15],[x+10,y-14],[x+14,y]],'#0c1430');ulVieleck([[x-4,y-14],[x-2,y-28],[x+4,y-28],[x+6,y-14]],'#0c1430');g.fillRect(x-1,y-34,1,8);g.fillStyle='#8adcff';g.fillRect(x-1,y-26,2,1)});for(let i=0;i<7;i++){boaTon('tritt',.4+i*.12);shake(1+i*.6,110);await z.w(125)}await z.gehen(560,-230,3,4);tkEis(z.li+6,z.y,1.3,1300,5);tkEis(z.re-6,z.y,1.3,1300,5);z.wucht(12,BOA_EIS);z.name();await z.pose('strike',460)},
  // Rufe laufen als Ringe über das Wasser, aus ihnen formt es sich
  async gkecho(e,z){for(let i=0;i<8;i++)z.bild(1200,k=>{g.globalAlpha=(1-k)*.8;g.strokeStyle=i%2?'#e0fff8':'#5ad0c8';g.lineWidth=1.5;g.beginPath();g.ellipse([60,250,120,200,30,290,160,90][i],[130,120,150,140,110,150,112,152][i],8+k*46,(8+k*46)*.3,0,0,7);g.stroke()},1,i*110);tkNoten([20,60],[z.x,z.my],['#b8fff0','#5ad0c8'],8,1400);tkNoten([300,50],[z.x,z.my],['#b8fff0','#e0fff8'],8,1500);boaTon('licht',.8);await z.w(900);e.boa={a:0,ts:1,ton:'#b8fff0'};await z.an(900,(q,l)=>{if(!e.boa)return;e.boa.a=l*(.6+.4*Math.sin(l*30));e.boa.ts=1-ulK(l,.6,1);e.ox=Math.sin(l*26)*18*(1-l)},EASE.l);z.da();for(let i=0;i<3;i++)tkRing(z.x,z.my,120,'#b8fff0',900,1,3,i*140);shake(6,500);z.name();await z.pose('cast',460)},
  // Ein Bolzen fliegt vorbei, dann kommt die Schützin nach
  async runhild(e,z){for(const[y,ab]of[[70,0],[104,150]]){z.bild(300,k=>{const X=-30+k*400;g.globalAlpha=1;g.fillStyle='#ffc878';g.fillRect(X-46,y,40,1);g.fillStyle='#6a4430';g.fillRect(X-10,y-1,18,2);g.fillStyle='#e8f0ff';g.fillRect(X+8,y-1,5,2)},0,ab)}boaTon('tritt');await z.w(430);await z.gehen(780,-150,3,2);e.pose='wind';await z.w(320);z.wucht(5);tkStern(z.x+22,z.my-2,16,'#ffc878');z.name();await z.pose('strike',420)},
  // Ein Richtblock fällt, er rollt die Ärmel hoch
  async grimbald(e,z){z.bild(3300,k=>{const q=EASE.i(ulK(k,0,.1)),a=1-ulK(k,.85,1),x=z.re+16,y=z.y+2-(1-q)*170;g.globalAlpha=a;g.fillStyle='#1a0c0a';g.fillRect(x-13,y-19,27,20);g.fillStyle='#6a4630';g.fillRect(x-12,y-18,25,18);g.fillStyle='#a87a50';g.fillRect(x-12,y-18,25,5);g.fillStyle='#4a1c1e';g.fillRect(x-4,y-16,8,7)},1);await z.w(330);shake(9,300);boaTon('schlag');fxDust(z.re+16,z.y);await z.w(200);await z.gehen(900,-160,4,4);ulSchnitt(z.x+20,z.my,-1.1,'#e8d8b0',5);z.wucht(9);z.name();await z.pose('strike',420)},
  // Es regnet Hausrat und Münzen
  async balduin(e,z){const W_=tkRnd(16,i=>[rnd(10,W-10),rnd(0,.45),rnd(100,166),i%4,rnd(-3,3)]);z.bild(2300,k=>{for(const[x,d,y,t,w]of W_){const q=ulK(k,d,d+.24);if(!q)continue;const p=ulK(k,d+.24,d+.4),Y=y-(1-EASE.i(q))*220-Math.sin(p*Math.PI)*12;g.save();g.globalAlpha=1-ulK(k,.85,1);g.translate(x,Y);g.rotate(w*(1-q)+w*.2);if(t===0){g.fillStyle='#2a1810';g.fillRect(-7,-1,14,3);g.fillRect(-6,1,2,8);g.fillRect(4,1,2,8);g.fillStyle='#a87040';g.fillRect(-7,-2,14,2)}else if(t===1){ulKreis(0,0,5,'#4a5060');ulKreis(0,-1,4,'#a8b0c0');g.fillStyle='#4a5060';g.fillRect(4,-1,7,2)}else if(t===2){ulVieleck([[-4,-3],[1,-3],[2,0],[6,1],[6,3],[-4,3]],'#8a3a2a')}else{ulKreis(0,0,3,'#a86a10');ulKreis(0,-.5,2.3,'#ffd860')}g.restore()}});for(let i=0;i<4;i++){boaTon(i%2?'kette':'tritt',.5);await z.w(180)}await z.gehen(720,-150,4,1);burst(z.x,z.my,30,['#ffd860','#fff0a0','#a86a10'],{vmin:60,vmax:190,ang:-1.57,spread:1,g:320,sz:2});boaTon('kette',.8);z.name();await z.pose('cast',500)},
  // Lichter gehen aus Gläsern auf und finden zueinander
  async heimweh(e,z){const P=tkRnd(40,i=>[rnd(-10,W+10),rnd(80,170),rnd(0,.3),i]);boaHimmel(z,3700,'#0c1848',.8);z.bild(1900,k=>{for(const[X,Y,d,i]of P){const q=EASE.io(ulK(k,d+.15,d+.62)),x=X+(z.mx+Math.sin(i*2.4)*z.br*.3-X)*q,y=Y-Math.sin(ulK(k,d,.6)*3)*22+(z.my+Math.cos(i*1.7)*z.ho*.3-Y)*q,a=ulK(k,d,d+.1)*(1-ulK(k,.88,1));tkSchein(x,y,8,'#8adcff',a*.7);ulKreis(x,y,1.5,'#ffffff',a)}});boaTon('licht');await z.w(1250);boaTon('licht',.7);await z.schemen(900,'#a8d8ff');tkRing(z.x,z.my,110,'#a8d8ff',1000);shake(5,500);z.name();await z.w(420)},
  // Erst eine Ratte, dann alle
  async rattenkoenig(e,z){const P=tkRnd(44,i=>[i%2?-20-rnd(0,90):W+20+rnd(0,90),rnd(100,166),rnd(0,.3),i]);z.bild(1700,k=>{for(const[X,Y,d,i]of P){const q=ulK(k,i?d+.18:0,i?d+.66:.5);if(!q||q===1)continue;const x=X+(z.mx-X)*q,y=Y+(z.y-4-Y)*q-Math.abs(Math.sin(now/45+i))*2,r=X>z.mx?-1:1;g.globalAlpha=1;ulVieleck([[x-7*r,y],[x-5*r,y-5],[x+3*r,y-5],[x+8*r,y-1],[x+3*r,y+1]],i%3?'#4a3626':'#2c2018');g.fillStyle='#c88a7a';g.fillRect(x-13*r-(r<0?6:0)+3,y-1,7,1);g.fillStyle='#ffd060';g.fillRect(x+4*r,y-3,1,1)}});for(let i=0;i<5;i++){boaTon('tritt',.3+i*.15);shake(1+i,150);await z.w(200)}await z.steigen(650,['#4a3626','#e8c860','#2c2018']);z.wucht(11,['#e8c860','#4a3626','#f0d890']);boaTon('schrei',.9);z.name();await z.pose('strike',420)},
  // Zwei Laternen im Dunkeln, die zu einem Schatten zusammenlaufen
  async schattenpaar(e,z){B.dimT=1;z.bild(1500,(k,a)=>{const q=EASE.io(ulK(k,.1,.8));for(const d of[-1,1]){const x=z.x+d*(120*(1-q)+10),y=z.my-10+Math.sin(now/200+d)*3;tkSchein(x,y,34,'#ffb040',a*.7);ulKreis(x,y,3,'#fff0c0',a);boaSchatten(x+d*8,z.y,a)}});for(let i=0;i<4;i++){boaTon('tritt',.5);await z.w(260)}await z.schemen(560,'#120824');boaTon('schrei');z.wucht(10,['#1c1040','#ffb040','#5a3a9a']);z.name();await z.pose('cast',460)},
  // Das Korn hebt sich, wird grau und zu Staub, der Staub zu ihr
  async hungerkoenigin(e,z){const P=tkRnd(80,()=>[rnd(0,W),rnd(120,178),rnd(0,.25),rnd(0,6)]);z.bild(1700,k=>{for(const[X,Y,d,p]of P){const q=EASE.io(ulK(k,d+.2,d+.72)),w=p+q*8,x=X+(z.mx+Math.cos(w)*40*(1-q)-X)*q,y=Y-ulK(k,d,d+.3)*30+(z.my+Math.sin(w)*30*(1-q)-Y)*q;g.globalAlpha=1-ulK(k,.88,1);g.fillStyle=q<.3?'#f0c85c':q<.6?'#a89a70':'#4a3a5a';g.fillRect(x,y,3,2)}});boaTon('wind');await z.w(1100);await z.schemen(850,'#1a0828');boaAugen(z,[[z.li-14,z.my],[z.re+6,z.my-14],[z.li-8,z.my+30],[z.re+10,z.my+22]],1500,'#f0c85c');z.wucht(11,['#4a3a5a','#f0c85c','#2a0a3c']);z.name();await z.pose('cast',480)},
  // Hornsignal, das Fallgitter kracht herunter, er steht davor
  async torhauptmann(e,z){boaTon('bruell',.5);z.bild(3000,k=>{const q=EASE.i(ulK(k,.04,.16)),a=1-ulK(k,.86,1),h=94;g.globalAlpha=a;for(let i=0;i<8;i++){const x=z.x-62+i*17;g.fillStyle='#100c14';g.fillRect(x-1,-h*(1-q)-8,6,h);g.fillStyle='#6a6a78';g.fillRect(x,-h*(1-q)-8,3,h);ulVieleck([[x-1,h-8-h*(1-q)],[x+5,h-8-h*(1-q)],[x+2,h-h*(1-q)]],'#a8a8b8')}for(let j=0;j<4;j++){g.fillStyle='#4a4a58';g.fillRect(z.x-66,j*24-h*(1-q),134,3)}},1);await z.w(480);shake(10,360);boaTon('schlag');boaTon('kette');await z.gehen(820,-160,4,4);z.wucht(8);z.name();await z.pose('strike',440)},
  // Scharren, Schnauben, dann im Galopp quer durchs Bild
  async kgkeiler(e,z){boaAugen(z,[[14,104,6]],760,'#ffb040');for(let i=0;i<3;i++){boaTon('tritt',.7);burst(10,150,9,BOA_ERDE,{vmax:130,ang:-2.4,spread:.5,g:240});await z.w(210)}boaTon('bruell',.7);await z.gehen(460,-230,5,6);e.pose='strike';await z.an(300,q=>{e.ox=30*Math.sin(q*Math.PI)});z.wucht(13,['#8a7050','#a84a3a','#5a7a3a']);boaTreiben(z,1600,18,['#a84a6a','#5a8a3a','#8a6030'],30,60,3);z.name();await z.w(420)},
  // Ein Kahn gleitet durch den Nebel und legt an
  async kgfaehr(e,z){for(const x of[40,150,250])tkWolke(x,138,60,['#14322e','#2a5048','#6a9a88'],2800,9);boaTreiben(z,3000,10,['#d8f07a'],8,-6,1);z.bild(2100,k=>{const x=z.x-190*(1-EASE.o(ulK(k,0,.62))),a=1-ulK(k,.85,1),y=z.y+Math.sin(now/300)*1.5;g.globalAlpha=a;ulVieleck([[x-44,y-9],[x-34,y+7],[x+30,y+7],[x+44,y-11],[x+34,y-4],[x-34,y-3]],'#1c120c');ulVieleck([[x-40,y-7],[x-32,y+5],[x+29,y+5],[x+40,y-8],[x+33,y-3],[x-33,y-2]],'#5a4030')});e.boa={a:1,ts:1,ton:'#0a1a18'};await z.an(1300,q=>{e.ox=-190*(1-q);e.oy=-3;if(e.boa)e.boa.ts=1-ulK(q,.75,1)},EASE.o);boaTon('tritt');z.wucht(6,['#2a5048','#6a9a88','#5a4030']);z.name();await z.pose('strike',460)},
  // Spatenstiche, Erde fliegt, aus der Grube steigt er mit den Knochen
  async kgghul(e,z){z.bild(3400,(k,a)=>{g.globalAlpha=a;g.fillStyle='#0a0610';g.beginPath();g.ellipse(z.x,z.y,52,10,0,0,7);g.fill();g.strokeStyle='#4a3a4a';g.lineWidth=3;g.stroke()},1);for(let i=0;i<4;i++){boaTon('tritt',.8);burst(z.x+rnd(-20,20),z.y,12,['#5a4a5a','#3a2c34','#d8ccaa'],{vmin:60,vmax:170,ang:-1.57+rnd(-.5,.5),spread:.35,g:300,sz:2});await z.w(230)}await z.steigen(950,['#5a4a5a','#d8ccaa','#3a2c34']);z.wucht(10,['#d8ccaa','#5a4a5a','#d8c0ff']);z.name();await z.pose('strike',420)},
  // Ein Weinen im Schneetreiben, dann schlängelt es sich heran
  async kgwurm(e,z){boaTreiben(z,3800,80,BOA_EIS,-200,50,2,5);boaTon('heul',.7);await z.w(520);e.boa={a:1,ts:1,ton:'#c8dcf8'};let i=0;await z.an(1350,(q,l)=>{e.ox=-210*(1-q);e.oy=Math.sin(l*18)*5;if(e.boa)e.boa.ts=.85*(1-ulK(l,.5,1));if(l*6>i){i++;shake(3,120);boaTon('tritt',.6)}},EASE.l);z.wucht(11,BOA_EIS);boaTon('heul',.5);z.name();await z.pose('strike',440)},
  // Kleine Betten, ein langer Schatten wächst über sie
  async kgsack(e,z){B.dimT=1;boaHimmel(z,3300,'#1c0e2e',.8,(k,a)=>{for(let i=0;i<5;i++){const x=18+i*66;g.globalAlpha=a;g.fillStyle='#2c1c3c';g.fillRect(x,74,42,12);g.fillStyle='#6a5a8a';g.fillRect(x+2,70,38,9);g.fillStyle='#e8e0f0';g.fillRect(x+2,68,10,7)}});z.bild(1300,k=>{const h=EASE.io(ulK(k,0,.75));g.globalAlpha=.85*(1-ulK(k,.85,1));ulVieleck([[z.x-20,z.y],[z.x-34*h-10,z.y-120*h],[z.x-8,z.y-160*h],[z.x+26*h,z.y-130*h],[z.x+56*h,z.y-70*h],[z.x+24,z.y]],'#08040e')});boaTon('wind',.8);for(let i=0;i<3;i++){boaTon('tritt',.6);await z.w(330)}await z.schemen(700,'#0c0616');z.wucht(9,['#1c0e2e','#f0d088','#5a4a6a']);z.name();await z.pose('strike',440)},
  // Morgendunst, Gras wächst, wo er auftritt
  async kghirsch(e,z){boaKegel(z,z.x,z.y,60,'#e0ffa8',3700);boaTreiben(z,3700,26,['#e0ffa8','#fff8d0'],8,-14,1);z.bild(3300,(k,a)=>{for(let i=0;i<34;i++){const x=z.x-100+i*6,q=ulK(k,.04+i*.011,.12+i*.011);g.globalAlpha=a;ulVieleck([[x-1.5,z.y+3+i%3*3],[x+1.5,z.y+3+i%3*3],[x+Math.sin(now/300+i)*2,z.y-(6+i*7%9)*q]],i%2?'#5a9a4a':'#8ac86a');if(i%5===0)ulKreis(x,z.y-(8+i%4)*q,1.6*q,i%2?'#ffffff':'#ffe07a',a)}});boaTon('licht',.8);await z.w(260);await z.gehen(1500,-170,4,1);e.flash=now+60;tkRing(z.x,z.my,100,'#e0ffa8',900);boaTon('glocke',.6);z.name();await z.w(420)},
  // Eine Sonne als Ziel, drei Pfeile stecken im Boden, dann sie
  async kgjaegerin(e,z){boaAugen(z,[[z.x-4,z.my-20,8]],900,'#ff4a5a');await z.w(520);for(let i=0;i<3;i++){const x=196+i*30,y=104+i*16;z.bild(2300,k=>{const q=EASE.i(ulK(k,0,.05)),X=z.x+(x-z.x)*q,Y=z.my+(y-z.my)*q;g.globalAlpha=1-ulK(k,.9,1);g.strokeStyle='#fff0c0';g.lineWidth=1.4;g.beginPath();g.moveTo(X,Y);g.lineTo(X-15,Y-13);g.stroke();ulVieleck([[X-15,Y-13],[X-20,Y-14],[X-16,Y-18]],'#c84a5a')});boaTon('tritt',.8);shake(2,120);await z.w(190)}await z.fallen(360,170,-40);z.wucht(8,['#1a1030','#4b206b','#fff0c0']);z.name();await z.pose('strike',480)},

  // Lichter ohne Namen, der Falter trägt sie in den Flügeln
  async wvesper(e,z){boaHimmel(z,4300,'#0c0830',.95,(k,a)=>{ulSternhimmel(a);ulMond(52,36,17,a,['#e8e0ff','#b8a8e8','#8a70d8'])});const P=tkRnd(30,i=>[rnd(0,W),rnd(70,170),i]);z.bild(3900,(k,a)=>{for(const[X,Y,i]of P){const y=Y-k*70;tkSchein(X+Math.sin(now/400+i)*7,y,8,'#b8a0ff',a*.7);ulKreis(X+Math.sin(now/400+i)*7,y,1.3,'#ffffff',a)}});boaTon('licht',.9);await z.w(420);e.boa={a:1,ts:1,ton:'#0c0626',gr:.35};await z.an(1450,(q,l)=>{e.ox=Math.sin(l*6.28)*70*(1-l);e.oy=-90*(1-q);if(e.boa){e.boa.gr=.35+.65*q;e.boa.ts=1-ulK(q,.7,1)}});z.da();ulWelle(z.x,z.y,'#b8a0ff',190,900);shake(5,500);burst(z.x,z.my-20,40,['#b8a0ff','#ffffff','#7a40c8'],{vmax:120,g:-10,lmin:700,lmax:1300});boaTon('glocke',.8);z.name();await z.pose('cast',620)},
  // Mittagslicht, die Mondsilberkette klirrt, er brüllt
  async wilvar(e,z){boaHimmel(z,4000,'#a85a10',.6);z.bild(3800,(k,a)=>ulSonne(z.x,54,28*EASE.o(ulK(k,0,.4)),a),1);boaTon('kette');await z.w(440);await z.nah(950,.4,'#5a2c08');z.bild(1200,(k,a)=>{g.globalAlpha=a;baKette(z.li-70,z.y+8,z.x-26,z.my+34,16-k*14,'#c8d8f0');baKette(z.re+60,z.y+8,z.x+30,z.my+34,16-k*14,'#c8d8f0')});boaTon('bruell',1.2);for(let i=0;i<3;i++)tkRing(z.x+20,z.my-14,170,'#ffd860',760,1,4,i*130);z.wucht(14,['#ffd860','#ffffff','#9a4a08']);z.name();await z.pose('cast',640)},
  // Wurzeln heben den Boden, der Wald steht auf
  async wlinnar(e,z){ulRisse(z.x,z.y,2800,'#6aa84a',12,170);for(let i=0;i<8;i++)baRanke(z.x-96+i*27,z.y+8,rnd(30,64),(i-3.5)*-.16,9,['#1c120a','#5a3c20','#8a6a3a','#a8e07a'],2200,i*70,i%2);await z.w(560);boaTon('bruell',.7);await z.steigen(1200,['#5a3c20','#6aa84a','#8a7050']);boaWirbel(z,z.mx,z.my-20,96,30,2400,boaBlatt('#a8e07a','#6aa84a','#ffe07a'));z.wucht(16,['#5a3c20','#a8e07a','#8a7050']);z.name();await z.pose('strike',560)},
  // Das Wasser zieht sich zurück, dann kommt es wieder, und sie darin
  async wmarun(e,z){boaHimmel(z,4000,'#082848',.8);z.bild(900,k=>{g.globalAlpha=.7*(1-ulK(k,.7,1));for(let i=0;i<14;i++){g.fillStyle=i%2?'#8ad8ff':'#3a8ac8';g.fillRect(((i*47-k*420)%380+380)%380-30,96+i*6,38,2)}});boaTon('wind',.8);await z.w(780);boaWoge(z,1500,128);boaTon('bruell',.7);shake(8,900);await z.w(440);await z.steigen(720,['#8ad8ff','#ffffff','#3a8ac8']);boaTreiben(z,1700,60,['#8ad8ff','#ffffff'],-20,190,2);z.wucht(15,['#8ad8ff','#ffffff','#0e3a66']);z.name();await z.pose('cast',620)},
  // Der Berg bebt, Steine fallen, zwei Augen gehen auf
  async wodrun(e,z){for(let i=0;i<3;i++){shake(5+i*4,460);boaTon('schlag',.6+i*.25);baSteinschlag([[40+i*90,130,5,0],[90+i*60,160,4,90],[280-i*50,140,6,140]],620);if(i===0){e.boa={a:1,ts:1,ton:'#241a12'}}if(i===1)boaAugen(z,[[z.re-26,z.my-22,10]],1300,'#ffc050');await z.w(440)}await z.an(700,q=>{if(e.boa)e.boa.ts=1-q;e.jit=now+40},EASE.l);e.jit=0;for(const[x,h]of[[-86,46],[90,54],[-60,30],[66,34]])ulFels(z.x+x,z.y+6,h,13,2200,1);z.wucht(18,BOA_FELS);boaTon('bruell');z.name();await z.pose('strike',560)},
  // Ein Häufchen Asche, ein Funke, dann brennt der Himmel
  async wysmera(e,z){B.dimT=1;z.bild(1300,k=>{g.globalAlpha=1-ulK(k,.8,1);ulVieleck([[z.x-26,z.y+2],[z.x-8,z.y-9],[z.x+6,z.y-7],[z.x+26,z.y+2]],'#4a4450');tkSchein(z.x,z.y-6,6+k*k*40,'#ff9a4a',.4+k*.6);ulKreis(z.x,z.y-6,1+k*2,'#ffffff')});await z.w(1000);boaTon('schrei');ulSaeule(z.x,z.y,52,'#ffb070','#ff5a8a',1500);for(const d of[-48,-24,0,24,48])tkFeuer(z.x+d,z.y+4,16,96-Math.abs(d),1300,['#d04080','#ff9a4a','#fff4c0']);z.blitz('#ffe0b0',.8,500);e.boa={a:1,ts:1,ton:'#fff4c0'};await z.an(720,q=>{e.oy=70*(1-q);if(e.boa)e.boa.ts=1-ulK(q,.3,1)},EASE.o);z.da();ulFedern('#ffb070',34,2600);ulWelle(z.x,z.y,'#ffb070',190,900);boaTon('licht');z.name();await z.pose('cast',640)},
  // Stille, Mond, ein Heulen, das niemand beantwortet
  async wrhovan(e,z){boaHimmel(z,4300,'#0c1434',.95,(k,a)=>{ulSternhimmel(a*.7);ulMond(z.x+50,50,34,a,['#f4f8ff','#c8d8f4','#a8ccff']);ulBerge('#060a1c',24,1.4,a)});e.boa={a:1,ts:1,ton:'#060a1c'};e.oy=-8;e.cast=1;boaTon('heul',1.2);for(let i=0;i<3;i++)tkRing(z.x+30,z.ob+24,150,'#a8ccff',1000,1,2,i*220);await z.w(1250);e.cast=0;await z.an(620,q=>{e.oy=-8*(1-q);if(e.boa)e.boa.ts=1-q},EASE.l);z.wucht(12,['#a8ccff','#ffffff','#1a2250']);z.name();await z.pose('strike',520)},

  // Rote Spuren jagen im Zickzack heran
  async rwblut(e,z){boaTon('heul',.8);await z.w(420);const P=[[-40,110],[210,90],[40,150],[230,140],[z.x,z.my]];for(let i=1;i<5;i++){const[a,b]=P[i-1],[c,d]=P[i];z.bild(260,k=>{g.globalCompositeOperation='lighter';g.globalAlpha=1-k;g.strokeStyle='#ff4a4a';g.lineWidth=5*(1-k)+1;g.beginPath();g.moveTo(a,b);g.lineTo(a+(c-a)*Math.min(1,k*3),b+(d-b)*Math.min(1,k*3));g.stroke()});boaTon('tritt',.7);shake(3,100);await z.w(115)}ulKlauenriss(z.x,z.my,900,'#ff4a4a');z.wucht(12,['#ff4a4a','#3a0610','#8a7050']);z.name();await z.pose('strike',480)},
  // Weißes Fell im weißen Nebel
  async rwbleich(e,z){for(const x of[z.x-50,z.x+10,z.x+60])tkWolke(x,z.y-16,50,['#4a5a78','#a8b8d0','#f0f8ff'],2600,10);boaTon('heul');await z.w(560);boaAugen(z,[[z.x,z.ob+28,8]],900,'#8adcff');await z.w(320);await z.schemen(980,'#e8f4ff');shake(5,400);tkRing(z.x,z.my,120,'#d8f4ff',900);boaTon('heul',.6);z.name();await z.pose('cast',560)},
  // Gitterstäbe biegen sich, dann springt er hindurch
  async rwkette(e,z){let auf=0;z.bild(1700,k=>{const a=1-ulK(k,.75,1);g.globalAlpha=a;for(let i=0;i<9;i++){const x=z.li-10+i*(z.br+20)/8,d=(i<4.5?-1:1)*auf*(26-Math.abs(i-4)*5);for(const[c,b]of[['#100c14',6],['#8a8c98',2.4]]){g.strokeStyle=c;g.lineWidth=b;g.beginPath();g.moveTo(x,z.ob-16);g.quadraticCurveTo(x+d,z.my,x,z.y+4);g.stroke()}}});e.boa={a:1,ts:1,ton:'#120a0a'};boaTon('bruell',.7);for(let i=0;i<3;i++){boaTon('kette');shake(5+i*2,180);e.jit=now+160;const v=auf;await z.an(230,q=>{auf=v+(1/3)*q},EASE.o)}e.pose='strike';tkSplitter(z.x,z.my,26,['#8a8c98','#d0d4e0','#ffb060'],1.3);await z.an(260,q=>{if(e.boa){e.boa.gr=1+.18*Math.sin(q*Math.PI);e.boa.ts=1-q}});z.wucht(13,['#8a8c98','#ffb060','#8a7050']);z.name();await z.w(460)},
  // Silbernes Licht, eine einzige Klinge
  async silbermeisterin(e,z){boaHimmel(z,3700,'#101c40',.9,(k,a)=>ulMond(z.x,44,26,a,['#ffffff','#d0dcf0','#a8c0e8']));boaKegel(z,z.x,z.y,30,'#d8e8ff',3400);await z.gehen(1150,-160,5,2);e.pose='wind';await z.w(260);z.bild(620,k=>ulSichel(z.x+14,z.my,46*EASE.o(k),-.6+k*.5,`rgba(232,240,255,${1-k})`));boaTon('licht',.8);z.wucht(6,['#e8f0ff','#8a9ac8']);z.name();await z.pose('strike',500)},
  // Pfähle schlagen ein, dahinter geht die Sonne auf
  async vampirmeister(e,z){[[-54,0],[-32,120],[34,60],[56,180]].forEach(([d,ab],i)=>z.bild(2900,k=>{const q=EASE.i(ulK(k,0,.07)),x=z.x+d,y=z.y-(1-q)*180,n=d*.008;g.globalAlpha=1-ulK(k,.88,1);g.translate(x,y);g.rotate(n);ulVieleck([[-4,3],[-4,-34],[0,-44],[4,-34],[4,3]],'#2a1610');ulVieleck([[-3,2],[-3,-33],[0,-42],[0,2]],'#e0c8a0');ulVieleck([[0,2],[0,-42],[3,-33],[3,2]],'#a8845a')},1,ab));for(let i=0;i<4;i++){await z.w(i?95:200);shake(5,150);boaTon('tritt')}z.bild(3000,(k,a)=>{g.beginPath();g.rect(-60,-60,W+120,148);g.clip();ulSonne(z.x,96-36*EASE.o(ulK(k,0,.4)),24,a*.95)},1);await z.gehen(1000,-160,4,2);z.wucht(7,['#fff0b0','#e0c8a0','#7a4a2a']);z.name();await z.pose('strike',480)}
};
// Zwei laufende Gestalten hinter den Laternen
function boaSchatten(x,y,a){g.globalAlpha=a*.9;ulVieleck([[x-6,y],[x-5,y-22],[x+5,y-22],[x+7,y]],'#120824');ulKreis(x,y-27,5,'#120824',a*.9)}
