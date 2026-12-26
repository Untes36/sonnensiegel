// Sunseal · Sirenen in der Möwenbucht: Bilder, Werte, Fähigkeiten und Texte
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach kopfgeld.js, vor monsterbuch.js und elemente.js).
/* Drei Sirenen, alle echte Wesen (das Siegel zeigt sie, wie sie sind):
   sirene       betört mit ihrem Lied, am Strand zu jeder Tageszeit
   sirenep      Perlensirene mit der Muschelharfe, heilt und stärkt die anderen
   sirenem      Mondsirene, nur nachts, wächst mit der Gruppe mit */

/* ---------- Bilder ---------- */
Object.assign(LK,{
  sirene:{mon:'sirene',dog:1,body:'#1f9a98',dark:'#0c3a50',hair:'#d8482c',haut:'#f8d4bc',kleid:'#7c3474',flosse:'#ff9a78',iris:'#1fb89a'},
  sirenep:{mon:'sirene',dog:1,art:'harfe',body:'#8a6cc8',dark:'#33205c',hair:'#f0d890',haut:'#fbdccb',kleid:'#e8e0f4',flosse:'#f4b8dc',iris:'#7a5ae0'},
  sirenem:{mon:'sirene',dog:1,art:'mond',body:'#2c3f92',dark:'#0c1038',hair:'#33306e',haut:'#dfe0f6',kleid:'#4a4a9c',flosse:'#8ad8ff',iris:'#5ad8ff'}
});
// Meerfrau auf einer Welle. Kopf in Dreiviertelansicht, langes Haar im Seewind, Kleid aus Meerseide, der Fischleib rollt sich nach hinten auf
GB_BILD.sirene=function(o,L,pose,fr,sw){
  const M=gbMal(1,124,88,24,58),{st,ca,hu,zu,q}=gbLage(o,pose,sw),mond=o.art==='mond',harfe=o.art==='harfe',wh=sw?1.6:0,
    sc=gbRamp(o.body,'#06102c','#d8fff0'),sd=gbRamp(gbMix(o.body,'#0a1238',.4),'#050a20','#a8e0f0'),fi=gbRamp(o.flosse,o.dark,'#ffffff'),ha=gbRamp(o.hair,mond?'#0a0826':harfe?'#6a3a28':'#4a0c20',mond?'#b8c0ff':'#ffe8b8'),
    hau=gbRamp(o.haut,mond?'#4a4a90':'#a04c58','#fffaf4'),kl=gbRamp(o.kleid,mond?'#0c0e38':harfe?'#5a4488':'#2a0c34','#ffd8f0'),go=mond?gbRamp('#c8d4f4','#3a4480','#ffffff'):gbRamp('#ecc050','#5a2c10','#fffbd0'),wa=gbRamp('#3a90b8','#0c2c58','#d8fbff'),pe='#fff6ee',lid=mond?'#1c1850':'#4a1430',mund=mond?'#a84a98':'#d0304c',
    schuppe=(x,y)=>y%3===0&&(x+(y%6?2:0))%4<2?-.17:y%3===1&&(x+(y%6>2?2:0))%4===1?.12:0,
    straehne=(x,y)=>(x+(y>>1))%4===0?-.15:(x+(y>>1))%4===2?.06:0;
  const X=st?6:hu?-3:0,Y=hu?2:ca?-2:q;
  // Welle, auf der sie sitzt
  M.k(34,59,31,4.4,wa,null,0);
  // Fischleib: Hüfte, ein weiter Bogen, hinten hebt sich die Schwanzflosse
  const fx=hu?3:0,f0=[8-fx,33-(sw?2:0)+(st?3:0)];
  for(const l of[[[0,2],[-9,-3],[-15,-13],[-6,-11],[0,-3]],[[0,2],[3,-5],[9,-14],[9,-5],[4,3]],[[0,2],[-3,-5],[-3,-15],[2,-12],[3,-3]]])M.v(l.map(([a,b])=>[f0[0]+a,f0[1]+b]),fi);
  for(const[a,b]of[[-11,-9],[-2,-12],[7,-10]])M.ln(f0[0],f0[1],f0[0]+a,f0[1]+b,fi[2]);
  M.kette([[40+X*.4,43+Y,7.2],[45+X*.2,50,7.6],[37,56,6.6],[24,56.5,5],[14,50,3.8],[f0[0]+1,f0[1]+7,2.6],[f0[0],f0[1]+1,1.7]],sc,schuppe);
  // kleine Rückenflossen und Glanzpunkte
  for(const[a,b,n]of[[29,52,5],[22,51,4.4],[16,47,3.6]])M.v([[a-2.4,b+1],[a-3-wh*.5,b-n],[a+2.6,b+1.6]],fi,null,0);
  for(const[a,b]of[[41,47],[46,46],[49,52],[42,53],[34,54],[27,55],[20,53],[14,47],[11,42]])M.p(a,b,(a+fr)%2?sc[6]:'#ffffff');
  if(mond)for(const[a,b]of[[44,55],[36,58],[30,57],[22,57],[16,52]])M.k(a,b,1.1,1.1,'#7ae8ff',null,0);
  // langes Haar hinter dem Rücken
  M.ruck(X,Y);
  for(const l of[[[36,8,6],[29-wh*.4,16,5.4],[27-wh,26,4.4],[21-wh,35,3],[15-wh*1.8,39,.8]],[[37,10,6],[31,20,5.2],[30-wh*.5,31,4.2],[25-wh,41,2.8],[22-wh*1.6,47,.7]],[[39,12,5],[35,24,4],[34-wh*.4,35,3],[32-wh,43,.8]]])M.kette(l,ha,straehne);
  for(const[a,b,c,d]of[[29,14,25,27],[32,20,27,36]])M.ln(a,b,c-wh*.6,d,ha[5]);
  // abgewandter Arm
  const arm=(a,b,c)=>{M.kette([[...a,2.3],[...b,1.8],[...c,1.3]],hau)},hand=(x,y,l)=>{M.k(x,y,1.6,1.5,hau);for(const[a,b]of l)M.g(x,y,x+a,y+b,.8,.5,hau)},
    reif=(x,y)=>{M.k(x,y,2,1.2,go);M.p(x,y-1,pe)},
    schleier=(p,ra)=>M.v(p,ra,(x,y)=>(x+y)%3===0?.09:0);
  if(!harfe){
    if(st){arm([48,25],[57,26],[67,21]);reif(62,24);hand(68,20,[[4,-2],[5,0],[4,2]])}
    else if(ca){arm([48,25],[57,18],[60,8]);reif(59,12);hand(60,7,[[-1,-4],[2,-4],[4,-2]])}
    else{arm([48,25],[56,31],[64,26]);reif(60,29);hand(65,25,[[3,-3],[4,-1],[4,1]])}}
  // Oberkörper: Kleid aus Meerseide, hochgeschlossen an der Schulter gerafft, schmale Taille
  M.g(42.6,22,43,17,2.2,2.1,hau);
  M.k(42.4,25,7,3.6,hau);
  M.v([[36,24],[40,26],[44,27],[49.6,24],[49.6,30],[46.8,36],[48,43],[34.6,43],[36.6,36],[35,30]],kl,null,1);
  M.k(39.4,29.4,3.5,3.2,kl,null,0);M.k(46.2,29.4,3.3,3.2,kl,null,0);
  for(const[a,b,c,d]of[[37,32.6,42,35],[48.6,32,43,35],[39,38,40,42],[45,37,45,42]])M.ln(a,b,c,d,kl[2]);
  M.ln(36,25,43,27.4,go[4]);M.ln(43,27.4,49.4,25,go[4]);M.k(43,28,1.5,1.5,go);M.p(43,28,mond?'#7ae8ff':'#ffffff');
  // Tuch über die Hüfte mit Perlensaum
  schleier([[34,41],[48.6,41],[52,47],[46,52],[40,49],[35,53],[31.6,48]],kl);M.ln(34,41,48.6,41,go[4],2);
  for(const[a,b]of[[33,49],[36,51.6],[40,48.6],[43.6,50],[46.6,51],[50,48]])M.p(a,b,pe);M.k(41.6,42,1.7,1.6,fi);
  // Halsband aus Perlen
  for(const[a,b]of[[38.6,23],[40.6,24.4],[43,25],[45.4,24.4],[47.2,23]])M.p(a,b,pe,1,1);
  // Kopf
  M.ruck(X+(hu?-1:0),Y+(ca?-1:0));
  M.k(41.6,8,8.8,8.8,ha,straehne);M.k(44,10.4,6.5,6.7,hau,null,0);M.v([[38.6,13],[50.2,13],[47.4,17.2],[45,18.6],[42.4,17.2]],hau,null,0);
  M.v([[36,10],[37,1],[45,-1.4],[51,4.6],[50.4,8.6],[46.4,3.6],[42.6,7],[39.6,13]],ha);M.ln(39,3,45,.6,ha[5]);M.ln(38,6,42,3,ha[5]);
  // Strähnen vor der Schulter
  M.kette([[37,10,2.4],[36,17,2.4],[38,24,2.2],[35.6,31,1.7],[37-wh*.4,37,.6]],ha,straehne);M.kette([[50.4,6,1.4],[51.6,13,1.4],[50.6,20,1.2],[52+wh*.4,25,.5]],ha);
  // Augen mit langen Wimpern, ein Hauch Röte, volle Lippen
  if(zu){M.ln(40.6,11,43.6,11.6,lid);M.ln(47,11.6,49.6,11,lid);M.p(40,10.4,lid)}
  else{for(const[a,w]of[[41,3],[47,2]]){M.p(a,8.6,lid,w,1);M.p(a,9.6,gbMix(o.iris,'#0a1030',.35),w,1);M.p(a,10.6,o.iris,w,1);M.p(a,9.6,'#ffffff')}M.p(40,8.6,lid);M.p(39.4,7.6,lid);M.p(49,8.6,lid);M.p(41,11.6,gbMix(o.haut,lid,.35),2,1)}
  M.p(41,6.4,ha[1],3,1);M.p(47,6.4,ha[1],2,1);M.p(46,12.6,hau[2]);M.p(40,13,mond?'#c8a8e0':'#f4a8a0',2,1);M.p(48.6,13,mond?'#c8a8e0':'#f4a8a0');if(!mond&&!harfe)M.p(43,13.4,'#8a3a40');
  if(ca||st){M.p(44,14.6,mund,3,1);M.p(44,15.6,'#5a0c20',3,1);M.p(44,16.6,mund,2,1)}else{M.p(44,15,mund,3,1);M.p(44,16,gbMix(mund,'#ffffff',.4),2,1)}
  // Schmuck im Haar
  M.p(38,14,go[5]);M.p(38,15,pe,1,2);
  if(mond){M.ln(37,3,43,0,go[4]);M.ln(43,0,50,3.4,go[4]);M.kette([[39,-5,.7],[40.4,-2,1.3],[44,-.6,1.6],[47.6,-2,1.3],[49,-5,.7]],go);M.k(44,-5,1.4,1.4,'#7ae8ff',null,0);M.p(44,-6,'#ffffff')}
  else if(harfe){M.ln(37,3,43,0,go[4]);M.ln(43,0,50,3.4,go[4]);for(const[a,b,n]of[[38.4,1,1.2],[41,-1,1.5],[44.4,-2,1.8],[47.6,-.4,1.4]])M.k(a,b,n,n,gbRamp('#fff0f0','#9a78a8'),null,0)}
  else{for(const[a,b,c,d]of[[38,2,33,-5],[36,-1.6,31,-1],[40,.6,39,-7],[39.6,-3,43,-6]])M.g(a,b,c,d,1.3,.6,gbRamp('#ff8a6a','#6a1828'));M.v([[37,3],[40,-1.4],[44,.6],[41.6,4]],gbRamp('#fff0d8','#a0607a'));M.ln(40,3,41,0,'#c890a0')}
  // Arm vorn
  M.ruck(X,Y);
  if(harfe){// Muschelharfe an der Seite; die Hände liegen in den Saiten
    const z=ca?-3:0;M.kette([[54,44+z,2.4],[51,34+z,2],[55,22+z,1.8],[63,17+z,1.6],[69,20+z,1.9]],go);M.kette([[54,44+z,2.4],[62,40+z,1.9],[68,31+z,1.6],[69,20+z,1.9]],go);
    for(let i=0;i<5;i++)M.ln(55.6+i*2.7,22-i*1+z+(i>3?1:0),57+i*2.4,41.4-i*2.5+z,(i+fr)%2?'#ffffff':'#d8f4ff');M.k(54,44+z,3,2.8,gbRamp('#f8c8dc','#6a3a68'));M.ln(52,45+z,56,43+z,'#c87898');M.k(69,19+z,1.8,1.8,gbRamp('#fff0f0','#9a78a8'),null,0);
    if(st){arm([37,26],[46,33],[58,29]);reif(54,30);hand(59,29,[[4,-2],[5,0],[4,2]])}
    else{arm([37,26],[42,36],[55,34+z-(fr?2:0)]);reif(51,34+z);hand(56,33+z-(fr?2:0),[[3,-1],[3,1]])}
  }else if(st){arm([37,26],[45,33],[57,31]);reif(53,32);hand(58,31,[[4,-1],[5,1],[4,3]]);M.kette([[59,33,1.2],[66,34,2.6],[74,31,3.6],[80,24,3.2],[79,17,2.2],[74,15,1.4],[72,18,.6]],wa);for(const[a,b]of[[66,32],[73,28],[78,22],[77,16]])M.p(a,b,'#f0ffff',2,1);for(const[a,b]of[[86,17],[84,28],[70,24],[82,12]])M.k(a,b,1.1,1.1,'#c8f8ff',null,0)}
  else if(ca){arm([37,26],[29,20],[27,9]);reif(28,13);hand(27,8,[[-3,-3],[0,-4],[2,-3]])}
  else{arm([37,26],[33,35],[42,33]);reif(39,33.4);hand(43,32.6,[[3,-1],[3,.6]])}
  M.k(37,25,2.8,2.2,kl);M.k(48.8,24.8,2.3,1.9,kl);
  // Mondsirene: ein Schleier, in dem kleine Quallen treiben
  M.ruck();
  if(mond)for(const[a,b,n]of[[68,14,3.4],[16,14,2.8],[74,42,2.4]]){const y=b+(fr?-1.4:0);M.k(a,y-1,n,n*.9,gbRamp('#7aa8f0','#2a3a90'),null,0);M.p(a-n,y+1,'#c8e8ff',Math.round(n*2),1);M.p(a-1,y-n*.8,'#ffffff',2,1);for(const i of[-1,0,1]){M.ln(a+i*n*.6,y+2,a+i*n*.6+(sw?1:-1),y+4+n*.6,'#8ab8ff');M.ln(a+i*n*.6+(sw?1:-1),y+4+n*.6,a+i*n*.6,y+6+n+i,'#5a80d8')}}
  // Gischt vorn, darüber Tropfen; beim Singen Noten
  for(const[a,b,n]of[[12,60,6],[26,61,7],[42,61,8],[56,60,6]])M.k(a+(sw?1:0),b,n,2.2,wa,null,0);
  for(const[a,b]of[[8,59],[14,58],[21,59],[30,59],[37,60],[46,59],[53,58],[59,59]])M.p(a+(sw?1:0),b,'#f0ffff',3,1);
  for(const[a,b]of[[4,52],[63,50],[70,56]])M.p(a,b-(fr?2:0),'#c8f8ff');
  if(ca)for(const[a,b,c]of[[70,6,'#ffe0a0'],[78,18,'#ffb0d0'],[18,2,'#a8f0ff']]){const c2=mond?'#a8d8ff':c;M.k(a,b,1.6,1.3,c2,null,0);M.ln(a+1.4,b,a+1.4,b-6,c2);M.ln(a+1.4,b-6,a+4,b-4.6,c2)}
  return M.aus(L)};

/* ---------- Werte ---------- */
Object.assign(EN,{
  sirene:{real:1,n:'Sirene',tn:'Sirene',look:'sirene',hp:74,atk:11,def:5,mag:15,spd:12,xp:22,g:18,lines:['*Ein Lied, das jeder zu kennen glaubt*','„Komm näher. Das Wasser ist ganz warm.“','*Sie streicht sich das nasse Haar zurück*','„Wen vermisst du, Ritter?“']},
  sirenep:{real:1,n:'Perlensirene',tn:'Perlensirene',look:'sirenep',hp:66,atk:9,def:6,mag:16,spd:10,xp:22,g:26,lines:['*Eine Harfe klingt unter den Wellen*','„Setz dich zu uns. Nur ein Lied lang.“','*Perlen klirren leise*']},
  sirenem:{real:1,lvS:1,noEsc:1,n:'Mondsirene',tn:'Mondsirene',look:'sirenem',hp:190,atk:17,def:7,mag:25,spd:16,xp:72,g:60,lines:['*Ihre Stimme kommt von überall*','„Schlaf. Ich passe auf deine Träume auf.“','*Das Mondlicht folgt ihrer Hand*']}
});
Object.assign(LORE,{
  sirene:['Eine Verführerin aus dem Meer. Ihr Lied lockt gute Männer ins Wasser. Der Orden rät zu Wachs in den Ohren.','Eine Sirene. In ihrem Lied hört jeder den Menschen, den er am meisten vermisst. Darum gehen die Leute ins Wasser, und nicht nur die Männer.'],
  sirenep:['Eine Sirene mit goldener Harfe. Sie spielt, damit ihre Schwestern nicht müde werden.','Eine Sirene mit goldener Harfe. Jede Perle in ihrem Haar hat sie einem Ertrunkenen abgenommen. Sie weiß noch, welche von wem ist.'],
  sirenem:['Sie steigt nur nachts aus der See. Wer ihr in die Augen sieht, vergisst seine Gebete.','Sie kommt, wenn der Mond auf dem Wasser steht. Ihr Kuss nimmt die Kraft und die Angst zugleich. Manche Fischer rudern deswegen ein zweites Mal hinaus.']
});
Object.assign(FAEH,{
  sirene:[{n:['Lied der Sehnsucht','Song of Longing'],a:'stat',st:['schlaf',.7,2],fx:'noten',c:['#ffb0c8']},
    {n:['Betörender Blick','Beguiling Gaze'],a:'stat',b:['schwach',2],fx:'noten',c:['#ff9ad0']},
    {n:['Wellenpeitsche','Wave Whip'],a:'wurf',mag:1,m:1.1,el:'eis',c:['#8ad8ff','#e8ffff']},
    {gross:1,n:['Ruf der Tiefe','Call of the Deep'],a:'alle',mag:1,m:1.15,st:['schlaf',.3,2],fx:'flut',el:'eis',c:['#6ac8f0','#ffffff'],v:['holt tief Luft. Das Meer wird still.','draws a deep breath. The sea falls silent.']}],
  sirenep:[{n:['Perlenlied','Song of Pearls'],a:'heil',h:.25,max:3,g:1.5,c:['#ffe0f4']},
    {n:['Harfenklang','Harp Song'],a:'selbst',freunde:1,b:['atk',2],fx:'welle',c:['#e0c8ff']},
    {n:['Perlenregen','Rain of Pearls'],a:'wurf',mag:1,m:.6,mal:2,el:'licht',c:['#fff4f0','#e0b8e8']}],
  sirenem:[{n:['Kuss der Tiefe','Kiss of the Deep'],a:'hieb',mag:1,m:1.1,sauge:.6,el:'dunkel',c:['#8ab0ff','#e0c8ff']},
    {n:['Mondwiegenlied','Moon Lullaby'],a:'stat',alle:1,st:['schlaf',.35,2],fx:'noten',c:['#a8c8ff']},
    {n:['Quallenschleier','Jellyfish Veil'],a:'wurf',mag:1,m:.9,st:['gift',.5,1],el:'blitz',c:['#8ad8ff','#c8b0ff']},
    {gross:1,n:['Springflut','Spring Tide'],a:'alle',mag:1,m:1.35,fx:'flut',el:'eis',c:['#5a80e8','#d8f0ff'],v:['hebt beide Arme. Das Wasser steigt dem Mond entgegen.','raises both arms. The water climbs toward the moon.']}]
});

/* ---------- Wo sie erscheinen ---------- */
MAPS.bucht.enc.push(['sirene'],['sirene','krabbe'],['sirene','sirenep'],['sirene','sirene']);
// Nachts am Meer, neben den übrigen Nachtwesen (welt.js, onStep)
const SI_NACHT=[['sirenem'],['sirenem'],['sirene','sirenep'],['sirene','sirene','sirenep']],SI_NACHT_P=.5;
const siSirene=id=>id.startsWith('sirene');
{const alt=battle;battle=function(ids,o){if(ids.some(siSirene)&&!(o&&o.intro&&!o.intro.startsWith('Kreaturen der Nacht')))
  o={...o,intro:ids.includes('sirenem')?'Der Mond liegt auf dem Wasser. Jemand singt!':'Ein Lied weht über den Strand. Sirenen!'};return alt(ids,o)}}

/* ---------- Englisch ---------- */
for(const id of['sirene','sirenep','sirenem'])for(const f of FAEH[id]){I18N_D[f.n[0]]??=f.n[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}
wrEN({
 'Sirene':'Siren','Perlensirene':'Pearl Siren','Mondsirene':'Moon Siren',
 'Ein Lied weht über den Strand. Sirenen!':'A song drifts across the beach. Sirens!','Der Mond liegt auf dem Wasser. Jemand singt!':'The moon lies on the water. Someone is singing!',
 '*Ein Lied, das jeder zu kennen glaubt*':'*A song everyone thinks they know*','„Komm näher. Das Wasser ist ganz warm.“':'“Come closer. The water is lovely and warm.”','*Sie streicht sich das nasse Haar zurück*':'*She brushes back her wet hair*','„Wen vermisst du, Ritter?“':'“Who is it you miss, knight?”',
 '*Eine Harfe klingt unter den Wellen*':'*A harp sounds beneath the waves*','„Setz dich zu uns. Nur ein Lied lang.“':'“Sit with us. Just for one song.”','*Perlen klirren leise*':'*Pearls clink softly*',
 '*Ihre Stimme kommt von überall*':'*Her voice comes from everywhere*','„Schlaf. Ich passe auf deine Träume auf.“':'“Sleep. I’ll watch over your dreams.”','*Das Mondlicht folgt ihrer Hand*':'*The moonlight follows her hand*',
 'Eine Verführerin aus dem Meer. Ihr Lied lockt gute Männer ins Wasser. Der Orden rät zu Wachs in den Ohren.':'A temptress from the sea. Her song lures good men into the water. The Order recommends wax in the ears.',
 'Eine Sirene. In ihrem Lied hört jeder den Menschen, den er am meisten vermisst. Darum gehen die Leute ins Wasser, und nicht nur die Männer.':'A siren. In her song, everyone hears the person they miss most. That is why people walk into the water, and not only the men.',
 'Eine Sirene mit goldener Harfe. Sie spielt, damit ihre Schwestern nicht müde werden.':'A siren with a golden harp. She plays so that her sisters never tire.',
 'Eine Sirene mit goldener Harfe. Jede Perle in ihrem Haar hat sie einem Ertrunkenen abgenommen. Sie weiß noch, welche von wem ist.':'A siren with a golden harp. She took every pearl in her hair from someone who drowned. She still remembers whose is whose.',
 'Sie steigt nur nachts aus der See. Wer ihr in die Augen sieht, vergisst seine Gebete.':'She rises from the sea only at night. Look into her eyes and you forget your prayers.',
 'Sie kommt, wenn der Mond auf dem Wasser steht. Ihr Kuss nimmt die Kraft und die Angst zugleich. Manche Fischer rudern deswegen ein zweites Mal hinaus.':'She comes when the moon stands on the water. Her kiss takes your strength and your fear together. For that, some fishermen row out a second time.'
});
// Haar und Schwanzflosse brauchen Platz: zwei Gegner rücken weiter auseinander
{const alt=mkEnemy;mkEnemy=function(id,i,n){const e=alt(id,i,n);if(siSirene(id)&&n===2)e.x+=i?18:-12;return e}}
