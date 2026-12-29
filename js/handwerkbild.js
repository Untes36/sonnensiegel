// Sunseal · Das Handwerkerviertel: Karte, Torbögen, Druckerei, Färberei, Figuren und Musik
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach adelshaus.js, vor handwerk.js).
// Hier steht nur, was man sieht und hört. Die Geschichte vom Druckfehler steht in js/handwerk.js.

/* ---------- Karte ---------- */
// Oben in der Mitte das Tor zum Gildenhof, links die Druckerei, rechts die Kistenmacherei, am Kanal die Färberei. Unten geht es in die Stadt
MAPS.handwerk={name:'Handwerkerviertel',bg:'stadt',lv:10,rows:[
  '#############ff#############',
  '#fRRRRRf#####ff##RRRRûûRRRR#',
  '#fHHHHHf#####ff##HHHHûûHHHH#',
  '#fHDHHHf#####ff##HHDHûûHDHH#',
  '#ffffffffffff,,ffffffûûffff#',
  '#ffffffffffff,,ffffffûûffff#',
  '#ffffffffffff,,ffffffûûffff#',
  '#,,,,,,,,,,,,,,,,,,,,ùù,,,,#',
  '#,,,,,,,,,,,,,,,,,,,,ùù,,,,#',
  '#ffffffffffff,,ffffffûûffff#',
  '#fRRRRfffffff,,fRRRRfûûffff#',
  '#fHHHHfffffff,,fHHHHfûûffff#',
  '#fHDHHfffffff,,fHHDHfûûffff#',
  '#ffffffffffff,,ffffffûûffff#',
  '#ffffffffffff,,ffffffûûffff#',
  '#ffffffffffff,,ffffffûûffff#',
  '#ffffffffffff,,ffffffûûffff#',
  '#############,,#############'],
  exits:[{x:13,y:17,to:'stadt',tx:2,ty:4},{x:14,y:17,to:'stadt',tx:3,ty:4}]};
OUTDOOR.add('handwerk');SOLL_LV.handwerk=10;KG_KARTE.handwerk='stadt';WMN.handwerk='Handwerkerviertel';WELT_ZU.handwerk='stadt';
GB_STIL.handwerk={dach:['braun'],je:{2:'schiefer',17:'braun',23:'blau',16:'rot'},wand:['#d2bd98','#a08a68','#e6d4b0'],balken:'#4e3424'};
LI_ORT.handwerk=LI_ORT.stadt;WE_ORT.handwerk={w:WE_TAL};LS_KARTE.handwerk={',':'lehm'};

/* ---------- Die beiden Torbögen ---------- */
// Vier Felder breit, zwei davon offen. Sie stehen auf Mauerfeldern und sperren selbst nichts; Kael geht unter ihnen hindurch.
const HW_STEIN=['#4c4656','#787082','#948c9c','#b8b0bc'];
function hwBogen(R,hoch){
  const auf=i=>-12-Math.sqrt(Math.max(0,1-((i-15.5)/16)**2))*13|0;// Unterkante des Bogens über Spalte i
  const stein=(x,y)=>{const j=Math.floor((y+99)/6),xx=x+(j&1)*5+99,i=Math.floor(xx/11);return(y+99)%6===5||xx%11===10?HW_STEIN[0]:HW_STEIN[lsRnd(i,j,1201)>.62?2:1]};
  for(let x=0;x<64;x++){const u=x<16||x>=48?16:auf(x-16);for(let y=-hoch;y<u;y++)R(x,y,1,1,stein(x,y))}
  // Keilsteine um den Bogen, Kanten der Pfeiler, Sockel
  for(let i=0;i<32;i++){const u=auf(i);R(16+i,u-4,1,4,(i>>2)%2?HW_STEIN[3]:HW_STEIN[2]);R(16+i,u-1,1,1,HW_STEIN[0])}
  R(29,-30,6,6,HW_STEIN[3]);R(29,-25,6,1,HW_STEIN[0]);
  for(const x of[0,48]){R(x,-10,1,26,HW_STEIN[3]);R(x+15,-12,1,28,HW_STEIN[0]);R(x,11,16,5,HW_STEIN[2]);R(x,11,16,1,HW_STEIN[3])}
  // kleines Ziegeldach obenauf
  for(let j=0;j<7;j++)for(let x=-3-j/2|0;x<67+j/2;x++)R(x,-hoch-7+j,1,1,j===6?'#4a2018':(x+j*2+99)%5===0?'#7a3426':j<2?'#d07a58':'#a84e38')}
osDing('hwtor',[8,58,80,76],R=>{
  hwBogen(R,40);
  // Ein Schild für jedes Gewerk: Hammer, Buchstabe, Tuch
  for(const[a,f]of[[4,'#a83a26'],[25,'#34506e'],[46,'#7a4a86']]){R(a+2,-40,1,2,'#2a2430');R(a+11,-40,1,2,'#2a2430');R(a,-38,14,12,'#5a3a22');R(a+1,-37,12,10,f);R(a+1,-37,12,1,'#ffffff55')}
  R(8,-35,7,3,'#e4e8f2');R(11,-32,2,4,'#e0b070');
  for(const[a,b]of[[0,0],[5,0]])R(29+a,-35+b,1,6,'#f4ead0');for(const[a,b]of[[1,1],[2,2],[3,2],[4,1]])R(29+a,-35+b,1,2,'#f4ead0');
  R(49,-35,8,1,'#f4ead0');for(const[a,c]of[[0,'#e06a5a'],[3,'#f0c850'],[6,'#6a9ae0']])R(49+a,-34,2,5-a%2,c)
},{flach:1});
osDing('hwgilden',[8,60,80,78],R=>{
  hwBogen(R,42);
  R(-2,-42,68,3,'#3a2416');R(-2,-42,68,1,'#c8945a');
  for(const[i,g]of['esse','faehrte','handel','hand'].entries())geWappen(R,-3+i*18,-40,g,g==='hand')
},{flach:1});
// Ein Torflügel, ein Feld breit; der Bogen davor schneidet ihn oben rund. v 0 links, 1 rechts
osDing('hwfluegel',[1,28,18,46],(R,v)=>{
  for(let i=0;i<16;i++){const k=v?15-i:i;for(let y=-26;y<16;y++)R(i,y,1,1,k===15?'#2a1810':k%5===4?'#4a2c1a':(y===-16||y===-15||y===4||y===5)?'#5c5a68':k%5===0?'#96683e':'#7a5230')}
  R(v?3:10,-6,3,5,'#1a1020');R(v?3:10,-6,2,4,'#d8b060')
},{flach:1,roh:1});
Object.assign(ORT_BILD,{
  // Zwei Lampen an den Pfeilern des Gildentors
  hwlampen(R,x,y,e){for(const a of[5,53]){R(x+a,y-8,6,9,'#1a1020');R(x+a+1,y-7,4,6,Math.floor(now/260+a)%5?'#ffd070':'#ffe8a0');R(x+a+1,y-1,4,1,'#8a6a3a');hsSchein(x+a+3,y-4,14,'#ffb060',.2+.04*Math.sin(now/500+a))}},
  // Das Wasser hinter der Färberei. Welche Farbe es heute hat, sagt hwFarbe (handwerk.js)
  hwfluss(R,x,y,e){const c=[['#b84a58','#e07a80'],['#3a70c0','#78a8e8'],['#d8a838','#f4d070']][hwFarbe()],h=130;for(let i=0;i<46;i++){const k=(now/9000+lsRnd(i,1,1203))%1,a=3+lsRnd(i,2,1203)*24|0,b=k*h|0;g.globalAlpha=.55*Math.min(1,k*6)*(1-k*.45);R(x+a+Math.sin(k*9+i)*2,y+b,3+i%4,2,c[i%3?0:1])}
    g.globalAlpha=.22;R(x+1,y,30,h,c[0]);g.globalAlpha=1}
});
{const da=()=>!!S&&!S.tt&&!S.rb;
 for(const k of['stadt','gs_stadt','lichterfest']){OS_ZIER[k]=[...(OS_ZIER[k]||[]),['hwtor',1,3,{tief:.5}]];delete osZierBau[k]}
 OS_ZIER.handwerk=[['hwgilden',12,3,{tief:.5}],['hwlampen',12,3,{tief:.52,wenn:()=>gOffen()}],['hwfluss',21,9,{tief:-3,wenn:da}]]}

/* ---------- Dinge im Viertel ---------- */
const HW_K='#1a1020';
Object.assign(ORT_BILD,{
  // Die Druckerpresse, zwei Felder
 hwpresse(R,x,y){R(x-1,y+13,34,3,'rgba(0,0,0,.3)');for(const a of[1,27]){R(x+a,y-22,5,37,HW_K);R(x+a+1,y-21,3,35,'#8a5a34');R(x+a+1,y-21,1,35,'#b07a48')}R(x,y-24,33,7,HW_K);R(x+1,y-23,31,5,'#7a4c2a');R(x+1,y-23,31,1,'#b88450');R(x+14,y-18,5,12,HW_K);R(x+15,y-18,3,12,'#9aa2b2');R(x+18,y-12,14,2,HW_K);R(x+18,y-12,13,1,'#c8ccd8');R(x+7,y-7,19,4,HW_K);R(x+8,y-6,17,2,'#6a7080');R(x+3,y,27,9,HW_K);R(x+4,y+1,25,7,'#a87444');R(x+6,y-2,21,4,'#f2ead2');for(let i=0;i<5;i++)R(x+8+i*4,y-1,3,1,'#5a5060')},
  // Bunte Tücher der Färberei, drei Felder
  hwtuch(R,x,y,e){R(x,y-20,2,36,'#4a2e1a');R(x+46,y-20,2,36,'#4a2e1a');R(x,y-19,48,1,'#d8ccb0');const F=[['#a83a4a','#c85a62'],['#d8a030','#f0c050'],['#3a6ab0','#5a90d0']];for(let k=0;k<3;k++){const a=3+k*15,h=27-k%2*4,w=Math.sin(now/900+k)*1.5;for(let j=0;j<h;j++){const d=Math.round(w*j/h);R(x+a+d-1,y-18+j,14,1,HW_K);R(x+a+d,y-18+j,12,1,F[k][0]);R(x+a+d+2,y-18+j,3,1,F[k][1]);R(x+a+d+8,y-18+j,2,1,F[k][1])}}},
  // Bottich, e.v: rot, blau, gelb
  hwbottich(R,x,y,e){const b=['#b84a58','#3a70c0','#d8a838'][e.v];R(x-1,y+13,20,3,'rgba(0,0,0,.3)');R(x,y-2,17,16,HW_K);R(x+1,y,15,13,'#8a5a34');for(let i=3;i<15;i+=4)R(x+i,y,1,13,'#6a4024');R(x+1,y+3,15,1,'#9aa2b2');R(x+1,y+10,15,1,'#9aa2b2');R(x+1,y-1,15,4,b);R(x+3,y,6,1,'#ffffff55')},
  // Leine mit frischen Bogen, drei Felder breit. e.bild: 0 Bericht, 1 Steckbrief von Kael, 2 Steckbrief, absichtlich misslungen
  hwbogen(R,x,y,e){R(x,y-18,2,34,'#4a2e1a');R(x+46,y-18,2,34,'#4a2e1a');for(let i=0;i<46;i++)R(x+1+i,y-17+Math.sin(i/46*3.14)*3,1,1,'#d8ccb0');
    const haar=S&&S.fem?'#c8783a':'#e0b040';
    for(let k=0;k<4;k++){const a=4+k*11,w=Math.sin(now/700+k);for(let j=0;j<17;j++){const d=Math.round(w*j/17);R(x+a+d-1,y-15+j,11,1,HW_K);R(x+a+d,y-15+j,9,1,'#f2ead2')}
      R(x+a+3,y-17,2,3,'#8a5a34');
      if(!e.bild){R(x+a+1,y-13,7,1,'#3a3040');for(let j=0;j<4;j++)R(x+a+1,y-10+j*2,j%2?5:7,1,j===1?'#b83a44':'#8a8090');continue}
      R(x+a+1,y-14,7,2,'#a8384a');
      if(e.bild===1){R(x+a+2,y-11,5,6,haar);R(x+a+3,y-9,3,3,'#e8c8a0');R(x+a+3,y-8,1,1,HW_K);R(x+a+5,y-8,1,1,HW_K)}
      else{R(x+a+2,y-11,6,6,'#e8c8a0');R(x+a+1,y-10,1,3,'#e8c8a0');R(x+a+3,y-12,1,2,haar);R(x+a+6,y-12,1,1,haar);R(x+a+3,y-9,1,1,HW_K);R(x+a+6,y-10,1,2,HW_K);R(x+a+3,y-7,4,1,HW_K);R(x+a+4,y-7,1,1,'#ffffff')}
      R(x+a+1,y-3,7,1,'#8a8090')}},
  // Setzkasten, zwei Felder: schräge Lade mit vielen kleinen Fächern. e.zu: abgeschlossen
  hwkasten(R,x,y,e){R(x-1,y+13,34,3,'rgba(0,0,0,.3)');for(const a of[2,26]){R(x+a,y+4,4,11,HW_K);R(x+a+1,y+4,2,10,'#6a4426')}R(x-1,y-9,34,16,HW_K);R(x,y-8,32,14,'#8a5a34');R(x,y-8,32,1,'#c8945a');
    if(e.zu){R(x+1,y-6,30,11,'#6a4426');R(x+13,y-3,6,6,HW_K);R(x+14,y-2,4,4,'#d8b060');return}
    for(let j=0;j<3;j++)for(let i=0;i<7;i++){R(x+2+i*4,y-6+j*4,3,3,'#3a2416');if(i===3&&j===1){R(x+2+i*4,y-4+j*4,1,1,'#aab0c0');continue}R(x+2+i*4,y-5+j*4,3,2,'#8a90a4');R(x+2+i*4,y-5+j*4,1,1,'#e4e8f4')}},
  // Kiste voller Fehldrucke, obenauf ein rot durchgestrichener
  hwausschuss(R,x,y){R(x-1,y+13,19,3,'rgba(0,0,0,.3)');R(x-1,y+1,18,14,HW_K);R(x,y+2,16,12,'#8a5a34');for(const a of[4,9])R(x,y+a,16,1,'#5e3a20');for(const[a,b]of[[1,-3],[6,-5],[4,-1]]){R(x+a-1,y+b-1,10,7,HW_K);R(x+a,y+b,8,5,'#f2ead2');R(x+a+1,y+b+1,6,1,'#8a8090');R(x+a+1,y+b+3,5,1,'#c83a44')}},
  // Säcke mit alten Kleidern vom Orden, zwei Felder
  hwsaecke(R,x,y){R(x-1,y+13,34,3,'rgba(0,0,0,.3)');for(const[a,b]of[[0,2],[17,1]]){R(x+a-1,y+b-2,17,15,HW_K);R(x+a,y+b-1,15,13,'#b89a6a');R(x+a,y+b-1,4,13,'#d4b888');R(x+a+4,y+b-4,7,4,HW_K);R(x+a+5,y+b-3,5,3,'#b89a6a');R(x+a+7,y+b+4,4,4,'#e0a92c');R(x+a+8,y+b+5,2,2,'#fff0b0')}R(x+9,y-4,8,4,HW_K);R(x+10,y-3,6,2,'#c84a50');R(x+27,y-5,5,5,HW_K);R(x+28,y-4,3,3,'#6a9ae0')}
});
for(const k of['hwbogen','hwtuch','hwfluss','hwlampen'])LI_FLACH.add(k);

/* ---------- Musik ---------- */
// Ein Arbeitslied: Der Bass schlägt wie ein Hammer, die Melodie pfeift jemand nebenher
{const alt=mkTracks;mkTracks=function(){const T_=alt(),c=chs('G:4 C:4 G:4 D:4 Em:4 C:4 D:4 G:4'),m='G4:1 B4:1 D5:1 B4:1 E5:2 D5:1 C5:1 B4:1 D5:1 G5:2 F#5:1 E5:1 D5:2 E5:1 G5:1 E5:1 B4:1 C5:1 E5:1 D5:1 C5:1 A4:1 B4:1 C5:1 D5:1 G4:3 .:1';
  T_.handwerk={bpm:116,loop:1,v:[V('lead',{w:'triangle',vol:.085,fx:1,vib:1},sq(m)),V('arp',{w:'square',vol:.014,fx:1},arpV(c,'0 2 1 2',4)),V('bass',{w:'triangle',vol:.12},bassV(c,'0:1 0:1 7:2')),V('pad',{vol:.01,cut:800,fx:1},padV(c))]};return T_}}

/* ---------- Figuren ---------- */
Object.assign(LK,{
  hwpankraz:{hair:'#7a7480',hs:'short',skin:'#ecc8a8',a:{t:'leder',c:'#34384c',trim:'#8a90a8'},legs:'#3a3440'},
  hwliesbeth:{hair:'#3a2a30',hs:'long',fem:1,skin:'#f0ccac',a:{t:'leder',c:'#4a5a6a',trim:'#c8b890'},legs:'#4a4048',kid:1},
  hwcordula:{hair:'#b8603a',hs:'long',fem:1,skin:'#e4b894',a:{t:'robe',c:'#7a4a86',trim:'#f0c850',sash:'#3a70c0'}},
  hwhartmut:{hair:'#5a3a24',hs:'short',beard:'#5a3a24',skin:'#d8a47c',a:{t:'leder',c:'#7a5a34',trim:'#c8a060'},w:{t:'hammer',c:'#8a8c98'},legs:'#4a3a2c'},
  hwfridolin:{hair:'#d8a850',hs:'short',skin:'#f4d0b0',a:{t:'tunic',c:'#5a8a5a',trim:'#d8d0a0'},legs:'#5a4634',kid:1}});
Object.assign(NF,{
  hwpankraz:{f:'glatze',auge:'klein',iris:'#5a6a7a',bart:'schnauz',alt:1,schuerze:'#2a2c3c'},
  hwliesbeth:{f:'dutt',auge:'schmal',iris:'#4a6a8a',freck:1,schuerze:'#3a3c4c'},
  hwcordula:{f:'locken',auge:'klar',iris:'#5a8a5a',breit:1,schuerze:'#d8d0c0'},
  hwhartmut:{f:'kurz',auge:'weich',iris:'#6a4a2a',bart:'voll',breit:1,schuerze:'#5a4028'},
  hwfridolin:{f:'wirr',auge:'rund',iris:'#4a7ab0',freck:1}});
for(const k of['hwpankraz','hwliesbeth','hwcordula','hwhartmut','hwfridolin'])nfAnmelden(k);
Object.assign(PORT,{'Drucker Pankraz':'hwpankraz','Liesbeth':'hwliesbeth','Färberin Cordula':'hwcordula','Kistenmacher Hartmut':'hwhartmut','Fridolin':'hwfridolin'});
