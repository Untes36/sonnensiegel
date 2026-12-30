// Sunseal · Bitten von Ungeheuern: eine Sirene, eine Moorhexe, ein Halbwolf und eine Harpyie brauchen Hilfe
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach inseln.js, vor start.js).
/* Das Siegel verfälscht nur Menschen. Echte Ungeheuer sieht und hört Kael genau so, wie sie sind, und ausgerechnet ihnen glaubt er nicht.
   Alle vier Aufgaben sind freiwillig, es gibt keinen Riss dafür.
   S.flags (Vorsilbe ub):
     ubM  Muriel, Möwenbucht     1 gefragt, 3 Harfe in der Hand, 4 Abendlied ausgemacht      ubMe 1 Harfe zurück, 2 beide zusammen, 3 dem Orden, 9 angegriffen
     ubW  Walda, Irrmoor         1 gefragt, 2 Silberkraut dabei, 3 Topf in der Hand          ubWe 1 hingestellt, 2 ausgekippt, 9
          ubWs 1 = erst ausgekippt, später doch gebracht · ubWl Dank bekommen · ubFenna 1 = Fenna hat davon erzählt
     ubS  Sibbe, Grenzweg        1 Brief dabei                                              ubSe 1 abgegeben, 2 gelogen, 3 der Wache gegeben, 9
          ubSl Dank bekommen · ubSt 1 = Ulrike hat ohne Siegel die Wahrheit über die Tasche gehört
     ubK  Skadi, Bergpass        1 gefragt, 2 den Käfig gesehen, 3 Küken im Arm             ubKe 1 zurückgebracht, 3 im Käfig gelassen, 9
          ubKb Kämpfe beim Weggehen, ubKr 1 = Skadi hat sich gerächt
     ubFest 1 = alle vier waren im Lager
   Neues Ungeheuer mit Bitte: ubTreff() für die erste Begegnung, eine Zeile in UB_FRIEDE, wenn seine Art danach seltener angreift. */
const ubSi=()=>!!S.seal,ubOh=()=>!S.seal,ubF=()=>S.flags;
const ubFrei=()=>!!(S&&S.flags&&!S.tt&&!S.rb&&!S.auR&&!auAktiv());
const ubGut=()=>{const f=S.flags;return{m:f.ubMe===1||f.ubMe===2,w:f.ubWe===1,s:f.ubSe===1,k:f.ubKe===1}};
const ubAlle=()=>{const g=ubGut();return g.m&&g.w&&g.s&&g.k};
const ubKap3=()=>S.chap>=3||!!S.flags.route;

/* ---------- Aussehen ---------- */
Object.assign(LK,{
  ubmuriel:{...LK.sirenep,hair:'#f4c8b0',kleid:'#dce8f4',body:'#5a8cc0',dark:'#1c2c58',flosse:'#a8e0f0',iris:'#4a8ad0'},
  ubwalda:{...LK.moorhexe},
  ubsibbe:{...LK.halbwolf,hair:'#8a6a4a',cape:'#4e5a3e',w:null,wolfX:{fell:'#8a6a4a',iris:'#e0a030'}},
  ubskadi:{...LK.harpyie,body:'#3e6a8a',dark:'#162c44',hair:'#e8dcc0'},
  ubulrike:{hair:'#8a6a4a',hs:'long',fem:1,skin:'#f0c8a4',a:{t:'tunic',c:'#a86a4a',trim:'#f0e4d0'},legs:'#5a4a40'},
  ubwitwer:{hair:'#c8c4bc',hs:'short',beard:'#c8c4bc',skin:'#d8a47c',a:{t:'tunic',c:'#3e5a74',trim:'#d8d0b8'},legs:'#4a4438'},
  ubschau:{hair:'#2a1c24',hs:'short',beard:'#2a1c24',skin:'#e4b48c',a:{t:'tunic',c:'#8a2a4a',trim:'#e0b040'},h:{t:'hut',c:'#3a1c4a'},cape:'#5a2a6a',legs:'#2e2834'}});
Object.assign(NF,{
  ubsibbe:{f:'wirr',auge:'weich',iris:'#e0a030',stoppel:1,alt:1,pelz:'#8a6a4a'},
  ubulrike:{f:'zoepfe',auge:'klar',iris:'#a87a3a',freck:1,schuerze:'#f4f0e4'},
  ubwitwer:{f:'kurz',bart:'voll',auge:'weich',iris:'#5a7a94',alt:2},
  ubschau:{f:'seite',bart:'spitz',auge:'schmal',iris:'#5a7a4a',spott:1,hut:'schlapp',schal:'#e0b040'}});
for(const k of['ubsibbe','ubulrike','ubwitwer','ubschau']){if(NF[k].hut&&!NF_HUT[NF[k].hut])NF[k].hut='filz';nfAnmelden(k)}
// Gesichter der drei großen Figuren: auf der Karte und im Kampf stehen sie als Ungeheuer, im Gespräch braucht es ein Porträt
Object.assign(LK,{
  ubmurielp:{hair:'#f4c8b0',hs:'long',fem:1,skin:'#fbdccb',a:{t:'robe',c:'#8ab4d8',trim:'#f4f0ff'}},
  ubwaldap:{hair:'#c4c8b8',hs:'wild',fem:1,skin:'#a8b088',a:{t:'robe',c:'#4e5a34',trim:'#8a7a4a'},h:{t:'hut',c:'#3a3a2c'},cape:'#2c3424'},
  ubskadip:{hair:'#e8dcc0',hs:'wild',fem:1,skin:'#f4d8bc',a:{t:'leder',c:'#3e6a8a',trim:'#c8e0f0'}}});
Object.assign(NF,{ubmurielp:{f:'offen',auge:'klar',iris:'#4a8ad0'},ubwaldap:{f:'wirr',auge:'schmal',iris:'#a8c040',alt:2,hut:'filz',band:'#6a7a3a'},ubskadip:{f:'wirr',auge:'schmal',iris:'#e0a030'}});
A_EXTRA.ubmurielp={vorn(M){for(let i=0;i<9;i++)aStein(M,226+i*27,206-Math.sin(i/8*3.142)*34,i%2?6:9,'#f4f0ff');for(const[a,b,x,y]of[[440,190,486,120],[446,196,506,164],[436,184,458,104]])M.ink([[a,b],[(a+x)/2+6,(b+y)/2],[x,y]],9,'#e8788a',1,()=>1)}};
A_EXTRA.ubwaldap={haut(M){for(const e of[-1,1])for(const[a,b,c,d]of[[30,372,46,418],[62,338,92,350],[58,350,84,368],[66,232,20,226],[58,216,18,212]])M.ink([[334+e*a,b],[334+e*(a+c)/2+e*4,(b+d)/2+3],[334+e*c,d]],5,'#4a5638',.8);for(const[a,b,r]of[[262,356,5],[402,372,6],[388,264,4]])aStein(M,a,b,r,'#6a7a4a')},vorn(M){aBlatt(M,226,170,-2.2,44);aBlatt(M,244,164,-1.2,36,'#7a8a3a');aBlatt(M,430,170,-.8,40)}};
A_EXTRA.ubskadip={vorn(M){for(const s of[-1,1])for(let i=0;i<4;i++)aFeder(M,[[334+s*(104+i*4),214+i*34],[334+s*(168+i*6),172+i*46],[334+s*(236-i*10),150+i*62]],i%2?'#6a9ab8':'#3e6a8a',44);aFeder(M,[[320,120],[300,50],[262,-6]],'#6a9ab8',40);aFeder(M,[[340,116],[344,44],[330,-20]],'#c8e0f0',40)}};
for(const k of['ubmurielp','ubwaldap','ubskadip'])nfAnmelden(k);
Object.assign(PORT,{Muriel:'ubmurielp',Walda:'ubwaldap',Sibbe:'ubsibbe',Skadi:'ubskadip',Ulrike:'ubulrike',Witwer:'ubwitwer',Schausteller:'ubschau'});
for(const n of['Muriel','Walda','Sibbe','Skadi'])AU_OHNE.add(n);

const UB_K='#1a1020';
Object.assign(ORT_BILD,{
 ubharfe(R,x,y){R(x+1,y+13,13,2,'rgba(0,0,0,.28)');R(x+1,y-5,4,19,UB_K);R(x+2,y-4,2,17,'#d8a030');R(x+2,y-4,1,17,'#ffe89a');
  for(let i=0;i<11;i++){R(x+3+i,y-6+Math.round(Math.sin(i/3)*2),2,4,UB_K);R(x+3+i,y-5+Math.round(Math.sin(i/3)*2),2,2,'#f0c04a')}
  for(let i=0;i<9;i++){R(x+4+i,y+12-i,3,3,UB_K);R(x+4+i,y+13-i,2,1,'#d8a030')}for(const[a,h]of[[5,12],[7,10],[9,8],[11,5]])R(x+a,y-2,1,h,'#fff8e0');R(x+12,y-7,3,3,'#f4d8f0')},
 ubtopf(R,x,y,e){R(x+1,y+13,14,2,'rgba(0,0,0,.3)');R(x+2,y+4,12,10,UB_K);R(x+1,y+3,14,3,UB_K);R(x+3,y+5,10,8,'#4a4a58');R(x+3,y+5,2,7,'#76768a');R(x+2,y+3,12,2,'#6a6a7c');
  if(e.leer)R(x+4,y+4,8,1,'#c8ccd8');else{R(x+4,y+3,8,2,'#8ab06a');const k=Math.round(Math.sin(now/260));R(x+6+k,y-2,2,3,'rgba(230,240,230,.5)');R(x+9-k,y-5,2,3,'rgba(230,240,230,.35)')}},
 ubkraut(R,x,y){hsSchein(x+8,y+7,13,'#d8f0ff',.25);for(const[a,h]of[[3,7],[6,11],[9,12],[12,8]]){R(x+a,y+14-h,1,h,'#4a7a5a');R(x+a-1,y+13-h,3,3,'#e8f4ff');R(x+a,y+12-h,1,1,'#ffffff');R(x+a+1,y+17-h,2,1,'#9ac8b0')}},
 ubtasche(R,x,y){R(x+1,y+13,14,2,'rgba(0,0,0,.28)');R(x+2,y+5,12,9,UB_K);R(x+3,y+6,10,7,'#7a5432');R(x+3,y+6,10,3,'#a0744a');R(x+7,y+8,2,2,'#e0b040');R(x+4,y+1,1,5,'#5a3a20');R(x+11,y+1,1,5,'#5a3a20');R(x+5,y,6,1,'#5a3a20')},
 // Käfig auf einem Podest. v: 1 = leer, die Tür steht offen
 ubkaefig(R,x,y,e){R(x-3,y+12,22,4,'rgba(0,0,0,.3)');R(x-3,y+9,22,6,UB_K);R(x-2,y+10,20,4,'#8a2a4a');R(x-2,y+10,20,1,'#e0b040');R(x-2,y-10,20,19,'rgba(20,12,24,.55)');
  if(!e.v){const h=Math.round(Math.abs(Math.sin(now/500))),w=Math.sin(now/900)>.8?1:0;R(x+3,y-1+h,10,10-h,UB_K);R(x+4,y+h,8,8-h,'#6a9ab8');R(x+5,y-5+h,7,7,UB_K);R(x+6,y-4+h,5,5,'#f4d8bc');R(x+5,y-6+h,7,2,'#f0e4c8');R(x+7,y-7+h,1,2,'#f0e4c8');if(!w){R(x+7,y-2+h,1,2,'#1a2a4a');R(x+10,y-2+h,1,2,'#1a2a4a')}R(x+8,y+h,2,1,'#e09a3a');R(x+2,y+2+h,2,4,'#4a7a98');R(x+12,y+2+h,2,4,'#4a7a98');R(x+5,y+8,2,1,'#e0a040');R(x+9,y+8,2,1,'#e0a040')}
  for(let i=0;i<(e.v?4:6);i++)R(x-2+i*4,y-10,1,19,'#c8ccd8');if(e.v){R(x+17,y-10,1,19,'#c8ccd8');R(x+18,y-8,6,1,'#c8ccd8');R(x+23,y-8,1,16,'#c8ccd8')}
  R(x-3,y-12,22,3,UB_K);R(x-2,y-11,20,1,'#e0b040');R(x+7,y-15,2,3,'#e0b040')},
 ubkueken(R,x,y){const h=Math.round(Math.abs(Math.sin(now/240))*2);R(x+3,y+14,10,1,'rgba(0,0,0,.3)');R(x+3,y+4-h,10,10,UB_K);R(x+4,y+5-h,8,8,'#6a9ab8');R(x+4,y-1-h,8,7,UB_K);R(x+5,y-h,6,5,'#f4d8bc');R(x+4,y-2-h,8,2,'#f0e4c8');R(x+6,y+1-h,1,2,'#1a2a4a');R(x+9,y+1-h,1,2,'#1a2a4a');R(x+7,y+3-h,2,1,'#e09a3a');R(x+5,y+13-h,2,1,'#e0a040');R(x+9,y+13-h,2,1,'#e0a040')}
});

/* ---------- Andenken ---------- */
Object.assign(EQ,{
  ubperlen:{n:'Muriels Perlenkette',s:'r',who:FQ_ALLE,mag:5,def:3,fx:'wach'},
  ubumhang:{n:'Sibbes Reiseumhang',s:'r',who:FQ_ALLE,atk:3,def:3,spd:2,gfx:'am Tag noch schneller'},
  ubfeder:{n:'Skadis Schwungfeder',s:'r',who:FQ_ALLE,atk:4,spd:4,gfx:'ein Windstoß trifft einmal je Kampf alle Gegner'},
  ubloeffel:{n:'Waldas Kochlöffel',s:'r',who:FQ_ALLE,def:4,mag:4,fx:'regen'}});
for(const k of['ubperlen','ubumhang','ubfeder','ubloeffel'])RZ_NO.add(k);
{const alt=stats;stats=function(m){const s=alt(m);if(gwTraegt(m,'ubumhang')&&!isNight())s.spd+=5;return s}}
// Am Ende der ersten Runde fährt der Windstoß durch die Reihen
{const alt=roundEnd;roundEnd=async function(){
  const r=await alt(),b=B;if(r||!b||b.ubWind)return r;
  const m=b.pa.find(m=>m.hp>0&&gwTraegt(m,'ubfeder'));if(!m)return r;b.ubWind=1;
  await bmsg('Skadis Feder zittert. Ein Windstoß fährt durch die Reihen!',700);sfx('hit');shake(4,300);
  for(const t of aliveEn()){const[x,y]=eC(t);burst(x,y,18,['#ffffff','#c8e8ff','#6a9ab8'],{vmax:130,g:0});hurt(t,Math.max(1,Math.round(10+m.lv*3.2)),1)}
  await sleep(500);for(const t of [...b.en])if(t.hp<=0&&!t.dead)await afterHit(t);
  updPanel();return aliveEn().length?null:'win'}}

/* ---------- Skadis Rache ---------- */
Object.assign(EN,{ubskadi:{real:1,lvS:1,noEsc:1,n:'Skadi',tn:'Skadi',look:'ubskadi',hp:1700,atk:46,def:14,mag:32,spd:22,xp:90,g:0,lines:['„Vier Schnäbel! Ich zähle jeden Abend vier!“','*Ihr Schrei bricht sich an den Felsen*','„Du hast Eintritt bezahlt!“']}});
LORE.ubskadi=['Eine Harpyie vom Bergpass. Sie greift ohne jeden Grund Ritter an.','Skadi, Mutter von vier Küken. Sie hatte einen Grund, und sie hat ihn Kael sogar vorher erklärt.'];
FAEH.ubskadi=[{n:['Sturzflug','Swoop'],a:'hieb',m:1.25,sprung:1,fx:'hieb',c:['#c8e8ff','#ffffff']},
  {n:['Schriller Ruf','Shrill Cry'],a:'stat',alle:1,b:['schwach',2],fx:'noten',c:['#c8e8ff']},
  {gross:1,n:['Bergwind','Mountain Gale'],a:'alle',m:1.3,fx:'welle',c:['#ffffff','#6a9ab8'],v:['steigt hoch über den Pass und faltet die Flügel an.','rises high above the pass and folds her wings.']}];
EL_GEGNER.ubskadi=EL_GEGNER.harpyie;ZF_ART.ubskadi='federn';MB_ECHT.ubskadi={ab:5,ok:1};

/* ---------- Texte ---------- */
const ubG=(k,...v)=>()=>v.includes(S.flags[k]);
szNeu({
 /* Muriel */
 ubMa:[['','Auf einem Stein am Wasser sitzt eine Sirene. Sie singt nicht. Sie zählt an den Fingern etwas ab und fängt immer wieder von vorn an.','A siren is sitting on a stone by the water. She isn’t singing. She is counting something off on her fingers and keeps starting over.'],
  ['K','Halt! Kein Lied! Ich warne dich!','Halt! No singing! I’m warning you!'],
  ['Muriel','Ich kann gar nicht. Das ist es ja.','I can’t. That’s just it.'],
  ['K','Eine Sirene, die nicht singen kann. Eine Falle. Eine sehr schlechte.','A siren who can’t sing. It’s a trap. A very bad one.',ubSi],
  ['K','Was ist passiert?','What happened?',ubOh]],
 ubMb:[['Muriel','Der Sturm hat meine Harfe mitgenommen. Ohne sie finde ich die Töne nicht. Ich fange an, und dann stehe ich mitten im Lied und weiß nicht, wo es rausgeht.','The storm took my harp. Without it I can’t find the notes. I start, and then I’m standing in the middle of the song and can’t find the way out.'],
  ['Muriel','Abends höre ich sie. Drüben bei den Häusern. Jemand zupft daran, ganz falsch und ganz vorsichtig.','In the evenings I can hear it. Over by the houses. Someone is plucking at it, all wrong and very gently.'],
  ['K','Ich werde diese Harfe finden. Aber nicht für dich. Um die Menschen vor ihr zu schützen.','I will find that harp. But not for you. To protect the people from it.',ubSi],
  ['Muriel','Das geht auch.','That works too.',ubSi],
  ['K','Ich sehe nach.','I’ll take a look.',ubOh]],
 ubMvor:[['Muriel','Auf Glockenholm sitzt eine, die braucht keine Harfe. Aber die ist auch sehr alt. Ich übe noch.','There’s one on Glockenholm who doesn’t need a harp. But she’s very old. I’m still practicing.',()=>S.flags.inLied>=1],
  ['Muriel','Hinter den Häusern, wo es abends zupft. Du hörst es, wenn du stillstehst. Ritter stehen so selten still.','Over by the houses, where the plucking is in the evenings. You’ll hear it if you stand still. Knights so rarely stand still.']],
 ubWi0:[['Witwer','Schöner Abend. Oder Morgen. Ich passe da nicht mehr so auf.','Lovely evening. Or morning. I don’t keep track the way I used to.'],['','Neben ihm lehnt eine goldene Harfe.','A golden harp is leaning beside him.']],
 ubWi1:[['','Der alte Mann zupft eine Saite. Dann legt er schnell die Hand darauf, als wäre sie zu laut gewesen.','The old man plucks a string. Then he quickly lays his hand on it, as if it had been too loud.'],
  ['K','Woher habt Ihr diese Harfe?','Where did you get that harp?'],
  ['Witwer','Vom Strand. Nach dem Sturm. Ich kann gar nicht spielen. Aber wenn ich diese hier anfasse, höre ich meine Frau.','From the beach. After the storm. I can’t play at all. But when I touch this one, I hear my wife.'],
  ['Witwer','Sie ist vor elf Jahren hinausgefahren, und der Nebel war schneller. Sie sagt nichts Besonderes. Nur, dass ich die Tür zumachen soll. Es zieht.','She sailed out eleven years ago, and the fog was faster. She doesn’t say anything special. Only that I should shut the door. There’s a draft.'],
  ['K','Der Mann ist verhext.','This man is bewitched.',ubSi],
  ['Witwer','Ich weiß genau, dass sie nicht da ist, {junger Mann|junge Frau}. Die Tür mache ich trotzdem zu.','I know perfectly well that she isn’t there, young {man|lady}. I still shut the door.',ubSi],
  ['K','Die Harfe gehört jemandem. Sie braucht sie, um zu singen.','The harp belongs to someone. She needs it to sing.',ubOh]],
 ubWiNimm:[['Witwer','Sie gehört ihr? Ja, dann. Fremde Sachen gibt man zurück. Das hätte meine Frau auch gesagt.','It’s hers? Well, then. You give back what isn’t yours. My wife would have said so, too.'],
  ['','Er wischt die Harfe mit dem Ärmel ab, länger als nötig. Dann gibt er sie her.','He wipes the harp with his sleeve, longer than he needs to. Then he hands it over.']],
 ubWiBeide:[['K','Und wenn sie hier spielt? Vor dem Steg. Und Ihr hört zu.','What if she plays here? By the pier. And you listen.'],
  ['Witwer','Eine Sirene. Vor meinem Steg.','A siren. By my pier.'],
  ['K','Unter strenger Aufsicht. Der Bucht.','Under strict supervision. By the bay.',ubSi],
  ['Witwer','Dann binde ich mir vorher ein Seil um den Bauch. Man weiß ja nie, was man tut, wenn es schön wird.','Then I’ll tie a rope around my belly first. You never know what you’ll do once it gets beautiful.'],
  ['','Er gibt Kael die Harfe. Danach geht er ein Seil suchen, ein sehr langes.','He hands Kael the harp. Then he goes to look for a rope, a very long one.']],
 ubWiOrden:[['','Zwei Ordensritter tragen die Harfe fort. Einer stößt damit gegen den Türrahmen. Es klingt, als würde jemand einen Namen sagen.','Two knights of the Order carry the harp away. One of them bumps it against the doorframe. It sounds like someone saying a name.'],
  ['K','Ihr seid erlöst.','You are free.'],['Witwer','So.','I see.'],['','Er steht auf und macht die Tür zu.','He gets up and shuts the door.']],
 ubMgib:[['','Muriel nimmt die Harfe, legt das Ohr daran und hört lange zu.','Muriel takes the harp, puts her ear to it and listens for a long time.'],
  ['Muriel','Da ist jetzt ein Lied drin, das vorher nicht drin war. Von einer Tür.','There’s a song in it now that wasn’t there before. About a door.'],
  ['Muriel','Ich singe niemanden ins Wasser, weißt du. Ich singe nur. Hinein gehen sie selbst. Ich setze mich ab jetzt weiter raus.','I don’t sing anyone into the water, you know. I only sing. They walk in by themselves. From now on I’ll sit further out.'],
  ['K','Das Ungeheuer hat seine Schuld gestanden. Ich habe es verwarnt.','The monster has confessed its guilt. I have given it a warning.',ubSi],
  ['Muriel','Hier. Dann schläfst du nicht ein, wenn eine von uns übt.','Here. So you won’t nod off when one of us is practicing.']],
 ubMbeide:[['','Am Abend sitzt der Witwer auf dem Steg. Um den Bauch hat er ein Seil. Es ist an drei Pfosten festgemacht.','That evening the widower is sitting on the pier. He has a rope around his belly. It is tied to three posts.'],
  ['','Muriel spielt. Sie spielt leise und singt nur ein bisschen. Von einer Frau, einem Haus und einer Tür, die immer offen steht.','Muriel plays. She plays softly and sings only a little. About a woman, a house, and a door that is always left open.'],
  ['','Der Witwer geht nicht ins Wasser. Er sagt einmal laut: „Ist doch zu!“ Dann lacht er, bis er weint.','The widower doesn’t walk into the water. Once he says out loud: “It IS shut!” Then he laughs until he cries.'],
  ['K','Ich habe die ganze Zeit aufgepasst. Falls etwas Böses passiert.','I kept watch the whole time. In case something evil happened.',ubSi],
  ['Muriel','Und?','And?',ubSi],['K','Es kommt sicher noch.','I’m sure it’s on its way.',ubSi],
  ['K','Danke, dass ich zuhören durfte.','Thank you for letting me listen.',ubOh],
  ['Muriel','Jede Woche einmal. Er bringt das Seil mit, ich die Harfe. Und das hier ist für dich.','Once a week. He’ll bring the rope, I’ll bring the harp. And this is for you.']],
 ubM9:[['Muriel','Ich finde wieder heraus. Aus dem Lied, meine ich.','I can find my way out again. Of the song, I mean.']],
 ubM92:[['Muriel','Letzte Woche hat er das Seil nur noch um einen Pfosten gebunden.','Last week he only tied the rope to one post.']],
 ubWi91:[['Witwer','Es ist still abends. Gute Stille. Ich mache trotzdem die Tür zu.','It’s quiet in the evenings. A good quiet. I shut the door all the same.']],
 ubWi92:[['Witwer','Freitags. Ich ziehe das gute Hemd an. Fürs Seil ist es zu schade, aber was soll man machen.','Fridays. I put on my good shirt. It’s a shame about the rope, but what can you do.']],
 ubWi93:[['Witwer','Der Stuhl daneben ist jetzt frei. Setzt Euch ruhig. Oder nicht.','The chair next to me is free now. Do sit down. Or don’t.']],
 ubWi94:[['Witwer','Sie sagen, da draußen saß eine Sirene. Vorher hat abends jemand gezupft, wenn ich gezupft habe. Jetzt zupfe nur noch ich.','They say there was a siren sitting out there. Before, someone would hum along when I plucked. Now it’s only me.']],

 /* Walda */
 ubHa:[['','Eine alte Moorhexe steht am Weg und rührt in einem leeren Topf. Sie sieht hinein, als wäre er schuld.','An old bog witch is standing by the path, stirring an empty pot. She is glaring into it as if it were to blame.'],
  ['Walda','Du. Hast du Hände?','You. Got hands?'],['K','Natürlich habe ich Hände.','Of course I have hands.'],
  ['Walda','Dann kannst du pflücken. Ich nicht mehr. Meine zittern, und Silberkraut mag das nicht.','Then you can pick herbs. I can’t anymore. Mine shake, and silverwort doesn’t like that.'],
  ['K','Wen willst du vergiften, Hexe?','Who are you planning to poison, witch?',ubSi],
  ['K','Wofür brauchst du es?','What do you need it for?',ubOh]],
 ubHb:[['Walda','Im Schilf husten Kinder. Seit drei Wochen. Hörst du das nicht?','There are children coughing in the reeds. Have been for three weeks. Can’t you hear them?'],
  ['','Kael hört in den Wind. Da ist nur Schilf.','Kael listens to the wind. There is nothing but reeds.',ubSi],
  ['','Kael hört in den Wind. Ganz leise, weit im Norden, hustet jemand.','Kael listens to the wind. Very faintly, far to the north, someone is coughing.',ubOh],
  ['K','Im Schilf wohnt niemand.','No one lives in the reeds.',ubSi],
  ['Walda','Dann hustet das Schilf. Mir egal. Es kriegt trotzdem Suppe.','Then the reeds are coughing. Fine by me. They’re getting soup either way.',ubSi],
  ['Walda','Die da drüben sagen, ich hätte ihnen den Husten angehext. Ich stelle den Topf nachts hin. Dann muss sich keiner bedanken.','The folk over there say I hexed the cough on them. I leave the pot at night. That way nobody has to say thank you.'],
  ['Lyra','Der Topf riecht nach etwas. Ich kenne das. Ich weiß nur nicht, woher.','That pot smells of something. I know that smell. I just don’t know from where.',()=>has('lyra')&&gkN('lyra')!==9],
  ['Lyra','So hat es bei uns im Winter gerochen. Meine Mutter hat gesagt, das bringt der Wind.','That’s how our house smelled in winter. My mother said the wind brought it.',()=>has('lyra')&&gkN('lyra')===9],
  ['Walda','Silberkraut wächst im Kräutergarten, hinten im Nebelwald. Drei Stängel. Nicht vier. Vier ist gierig.','Silverwort grows in the herb garden, at the far end of Mistwood. Three stalks. Not four. Four is greedy.']],
 ubHvor:[['Walda','Kräutergarten. Nebelwald. Drei Stängel. Soll ich es dir auf die Hand schreiben? Du hast ja welche.','Herb garden. Mistwood. Three stalks. Shall I write it on your hand? You did say you had some.']],
 ubKr:[['','Zwischen den Beeten wächst ein Kraut mit silbernen Blüten. Kael pflückt drei Stängel.','A plant with silver blossoms is growing between the beds. Kael picks three stalks.'],
  ['','Beim vierten zögert {er|sie} und lässt ihn stehen.','{He|She} hesitates over the fourth and leaves it there.']],
 ubHk:[['','Walda zerreibt das Kraut zwischen den Fingern. Aus dem Topf steigt ein Geruch nach Honig, Rauch und nassem Hund.','Walda crumbles the herb between her fingers. A smell of honey, smoke and wet dog rises from the pot.'],
  ['Walda','Bring ihn ans Schilf, ganz im Norden. Mich sehen sie kommen. Dich hören sie nur scheppern.','Take it to the reeds, right up north. Me, they see coming. You, they’ll only hear clanking.'],
  ['K','Ich nehme den Trank an mich. Zur Prüfung.','I am taking this brew into custody. For inspection.',ubSi],
  ['Walda','Prüf nicht zu viel davon. Es muss für neun reichen.','Don’t inspect too much of it. It has to feed nine.',ubSi]],
 ubHhin:[['','Das Schilf steht dicht. Kael stellt den Topf auf einen trockenen Fleck und klopft den Deckel fest.','The reeds are thick here. Kael sets the pot down on a dry patch and presses the lid on tight.']],
 ubHgut:[['K','Trinkt das, Schilf.','Drink up, reeds.',ubSi],['','{Er|Sie} kommt sich sehr dumm vor. Also bleibt {er|sie} in der Nähe, damit niemand den Topf umwirft.','{He|She} feels very foolish. So {he|she} stays nearby, to make sure nobody knocks the pot over.',ubSi],
  ['K','Da ist jemand. Ich gehe jetzt. Lasst es euch schmecken.','I know someone’s there. I’m leaving now. Enjoy the soup.',ubOh],
  ['','Am Morgen ist der Topf leer. Jemand hat ihn ausgespült und umgedreht zum Trocknen hingestellt.','By morning the pot is empty. Someone has rinsed it out and turned it upside down to dry.'],
  ['K','Das Moor hat ihn ausgetrunken. Und abgewaschen. Ein sehr ordentliches Moor.','The bog drank it all. And washed up. A very tidy bog.',ubSi]],
 ubHaus:[['','Kael kippt den Topf ins Moor. Es zischt nicht. Es dampft nicht. Es riecht nur kurz nach Winter und Honig.','Kael tips the pot into the bog. It doesn’t hiss. It doesn’t smoke. For a moment, it just smells of winter and honey.'],
  ['K','Ein Gifttrank weniger.','One less poison in the world.'],
  ['','Hinter dem Schilf hustet das Moor.','Behind the reeds, the bog is coughing.']],
 ubHdank:[['Walda','Ausgespült haben sie ihn. Sonst stellen sie ihn dreckig zurück. Du musst ja furchtbar geguckt haben.','They rinsed it out. Usually they leave it dirty. You must have been scowling something awful.'],
  ['Walda','Der Husten ist weg. Sie sagen, ich hätte ihn fortgehext. Na also. Geht doch.','The cough is gone. They say I hexed it away. There you go. See?'],
  ['Walda','Wenn du Tränke brauchst, sag es. Für Leute mit Händen mache ich einen Preis.','If you need potions, just say so. I give a discount to people with hands.']],
 ubHbos:[['Walda','Leer, sagst du. Und warum ist dann das Gras am Ufer so gesund?','Empty, you say. Then why is the grass on the bank looking so healthy?'],
  ['K','Ich habe ein Gift vernichtet.','I destroyed a poison.',ubSi],
  ['Walda','Du hast eine Suppe weggeschüttet. Geh weiter, Ritter. Ich muss von vorn anfangen, und mit vier Händen ginge es schneller.','You threw away a soup. Move along, knight. I have to start over, and four hands would have made it quicker.',ubSi]],
 ubHneu:[['K','Es war kein Gift. Ich habe es weggeschüttet, und da drüben haben Kinder gehustet.','It wasn’t poison. I poured it away, and there were children coughing over there.'],
  ['Walda','Ja. Der Kleinste hustet noch.','Yes. The smallest one still is.'],
  ['','Sie sieht Kael eine Weile an. Dann drückt sie {ihm|ihr} den nächsten Topf in die Hand.','She looks at Kael for a while. Then she presses the next pot into {his|her} hands.'],
  ['Walda','Entschuldigen kannst du dich beim Tragen.','You can be sorry while you carry it.']],
 ubFeGut:[['Fenna','Im Winter mit dem Husten stand auf einmal ein Topf im Schilf. Neun Kinder, neun Schalen. Und daneben Stiefelabdrücke, so groß wie Eure.','The winter of the cough, a pot turned up in the reeds one night. Nine children, nine bowls. And next to it, boot prints as big as yours.'],
  ['Fenna','Einer hat die ganze Nacht danebengestanden und mit dem Schilf geredet. Pelle spielt das heute noch nach.','Somebody stood next to it all night long and talked to the reeds. Pelle still acts it out.'],
  ['K','Ich dachte, da wohnt niemand.','I thought no one lived here.'],['Fenna','Trotzdem habt Ihr aufgepasst. Das ist mir lieber als umgekehrt.','And yet you kept watch. I’ll take that over the other way around.']],
 ubFeSpaet:[['Fenna','Erst kam ein Topf und floss ins Moor. Dann kam lange nichts. Dann kam noch einer. Der Kleinste ist wieder auf den Beinen. Er wird beim Laufen schnell müde.','First came a pot, and it went into the bog. Then nothing, for a long time. Then came another. The smallest is back on his feet. He gets tired quickly when he runs.'],
  ['K','Beide Töpfe hatte ich in der Hand.','I was the one holding both pots.'],['Fenna','Ich weiß. Schilf hat Augen.','I know. Reeds have eyes.']],
 ubFeBos:[['Fenna','Im Winter mit dem Husten hat jemand einen Topf ins Moor gekippt. Wir lagen im Schilf und haben zugesehen.','The winter of the cough, somebody tipped a pot into the bog. We lay in the reeds and watched.'],
  ['Fenna','Alle neun haben es geschafft. Aber der Kleinste läuft nicht mehr mit den anderen um die Wette. Er sitzt am Steg und gibt das Startzeichen.','All nine pulled through. But the smallest one doesn’t race with the others anymore. He sits on the boardwalk and says when to start.'],
  ['K','Das war ich.','That was me.'],['Fenna','Ja.','Yes.']],

 /* Sibbe */
 ubSa:[['','Unter einem Baum sitzt ein Halbwolf mit einer Tasche auf den Knien. Als er Kael sieht, hebt er langsam beide Hände.','A half-wolf is sitting under a tree with a bag on his knees. When he sees Kael, he slowly raises both hands.'],
  ['Sibbe','Ich will keinen Ärger. Ich will nur eine Briefmarke. Nein. Einen Boten. Ich bin etwas aufgeregt.','I don’t want any trouble. I just want a stamp. No. A messenger. I’m a little nervous.'],
  ['Sibbe','Moment. Du riechst ja selbst nach Mond. Dann muss ich dir nicht erklären, wie die Leute gucken.','Hold on. You smell of the moon yourself. Then I don’t need to explain the way people look at you.',()=>!!S.flags.halbwolf],
  ['K','Das ist... eine Verletzung.','It’s... an injury.',()=>!!S.flags.halbwolf&&ubSi()],
  ['Sibbe','Ja. So habe ich es am Anfang auch genannt.','Yes. That’s what I called it too, at first.',()=>!!S.flags.halbwolf&&ubSi()]],
 ubSb:[['Sibbe','Meine Tochter wohnt in Aurenhall. Ulrike. Sie backt. Ich komme nicht durchs Tor, die Wachen sehen die Ohren und dann sehen sie nichts anderes mehr.','My daughter lives in Aurenhall. Ulrike. She’s a baker. I can’t get through the gate. The guards see the ears, and after that they don’t see anything else.'],
  ['Sibbe','Ich war Soldat. Es war Winter, wir waren vierzig, dann waren wir drei. Da kam einer aus dem Wald und fragte, ob ich nach Hause will.','I was a soldier. It was winter. There were forty of us, then there were three. Then someone came out of the woods and asked me if I wanted to go home.'],
  ['Sibbe','Ich habe Ja gesagt. Ich habe nicht gefragt, wie ich dann aussehe.','I said yes. I didn’t ask what I would look like when I got there.'],
  ['K','Und in diesem Brief stehen geheime Pläne.','And this letter contains secret plans.',ubSi],
  ['Sibbe','Da steht drin, dass ich lebe. Und ob sie die Katze noch hat.','It says that I’m alive. And it asks if she still has the cat.'],
  ['K','Ein Code.','A code.',ubSi],
  ['K','Ich bringe ihn hin.','I’ll take it to her.',ubOh],
  ['','Er gibt Kael den Brief. An einer Ecke sind Zahnspuren, ganz vorsichtige.','He gives Kael the letter. There are tooth marks on one corner, very careful ones.']],
 ubSvor:[['Sibbe','Sie backt in Aurenhall, unten in der Stadt, links. Immer der Nase nach. Also, ich würde das so machen.','She bakes in Aurenhall, in the lower part of town, on the left. Just follow your nose. Well, that’s how I’d do it.']],
 ubU0:[['Ulrike','Brot ist aus, Wecken sind noch warm. Finger weg vom Blech, das ist heiß.','We’re out of bread, but the rolls are still warm. Hands off the tray, it’s hot.']],
 ubU1:[['Ulrike','Brot ist aus, Wecken sind... Ist was? Du guckst, als hättest du schlechte Nachrichten.','We’re out of bread, but the rolls are... What’s wrong? You look like you’re bringing bad news.'],
  ['Ulrike','Die hatte ich schon. Vor sechs Jahren, mit Siegel vom Orden. „Gefallen als Held.“ Ich habe damit den Ofen angemacht. Dann habe ich es bereut.','I’ve already had mine. Six years ago, with the Order’s seal on it. “Fell a hero.” I lit the oven with it. Then I was sorry I had.']],
 ubUgib:[['','Ulrike liest. Sie liest noch einmal. Dann setzt sie sich auf einen Mehlsack.','Ulrike reads. She reads it again. Then she sits down on a sack of flour.'],
  ['Ulrike','Sechs Jahre! Sechs Jahre, und er fragt nach der KATZE!','Six years! Six years, and he asks about the CAT!'],
  ['','Sie weint, sie schimpft, sie wirft einen Wecken an die Wand. Dann hebt sie ihn auf und packt ihn mit neun anderen in ein Tuch.','She cries, she curses, she throws a roll at the wall. Then she picks it up and wraps it in a cloth with nine others.'],
  ['K','Ich muss dich warnen. Er hat Ohren.','I have to warn you. He has ears.'],
  ['Ulrike','Hatte er immer. Zugehört hat er damit nie. Wo sitzt er?','He always did. Never once used them to listen. Where is he?']],
 ubUlug:[['K','Er ist tapfer gestorben. Er hat an dich gedacht.','He died bravely. He was thinking of you.'],
  ['Ulrike','Das stand auch in dem anderen Brief. Fast genauso.','That’s what the other letter said, too. Almost word for word.'],
  ['','Kael behält den Brief in der Tasche. Gnade fühlt sich schwerer an, als {er|sie} dachte.','Kael keeps the letter in {his|her} pocket. Mercy feels heavier than {he|she} expected.']],
 ubUwach:[['','Kael winkt die Torwache heran. Der Wächter liest den Brief, und beim Lesen bewegt er die Lippen.','Kael waves over a gate guard. The guard reads the letter, his lips moving as he reads.'],
  ['Wache','„Am Grenzweg, unter dem Baum.“ Danke. Den Rest brauchen wir nicht.','“On the Border Road, under the tree.” Thank you. We don’t need the rest.'],
  ['Ulrike','Was war das für ein Brief?','What letter was that?'],['K','Nichts. Eine Warnung.','Nothing. A warning.']],
 ubSdank:[['','Unter dem Baum liegt ein Tuch mit Krümeln. Sibbe hat Mehl auf der Nase, Ulrike hat Fell am Ärmel.','A cloth full of crumbs is spread under the tree. Sibbe has flour on his nose, and Ulrike has fur on her sleeve.'],
  ['Ulrike','Er schlingt immer noch. Das war schon vor den Ohren so.','He still wolfs down his food. He did that long before the ears.'],
  ['Sibbe','Die Katze hat jetzt vier Junge. Ich bin Großvater!','The cat has four kittens now. I’m a grandfather!'],
  ['K','Ich habe eine Familie unter Beobachtung gestellt. Jeden Mittag. Mit Brot.','I have placed a family under observation. Every day at noon. With bread.',ubSi],
  ['Sibbe','Nimm den Umhang. Der hat mich sechs Jahre lang gewärmt. Jetzt habe ich einen Schal. Er ist sehr hässlich. Sie hat ihn selbst gestrickt.','Take my cloak. It kept me warm for six years. Now I have a scarf. It’s very ugly. She knitted it herself.']],
 ubS9:[['Sibbe','Mittags Brot, abends in den Wald, bevor die Großen kommen. Mehr will ich gar nicht.','Bread at noon, back to the woods in the evening before the big ones come. That’s all I want.']],
 ubU9:[['Ulrike','Er sagt, die Wachen am Tor grüßen ihn jetzt. Sie grüßen die Wecken. Aber es ist ein Anfang.','He says the guards at the gate nod to him now. They’re nodding to the rolls. But it’s a start.']],
 ubSwart:[['Sibbe','Hat sie etwas gesagt?','Did she say anything?'],
  ['K','Sie... hatte viel zu tun.','She... was very busy.'],
  ['Sibbe','Ja. Backen ist viel Arbeit. Dann warte ich morgen wieder.','Yes. Baking is a lot of work. Then I’ll wait again tomorrow.']],
 ubUwahr:[['K','Ich habe dich angelogen. Er lebt. Das hier hat er dir geschrieben.','I lied to you. He’s alive. He wrote you this.'],
  ['','Ulrike sieht erst den Brief an und dann Kael. Der Blick ist schlimmer als jeder Kampf.','Ulrike looks at the letter first, and then at Kael. That look is worse than any battle.'],
  ['Ulrike','Und er sitzt da die ganze Zeit?','And he’s been sitting there this whole time?'],['K','Jeden Tag.','Every day.'],
  ['','Sie nimmt zehn Wecken und läuft los. Die Schürze hat sie noch an.','She grabs ten rolls and starts running. She still has her apron on.']],
 ubTa:[['','Unter dem Baum steht eine Tasche. Darin sind ein Kamm, eine halbe Kerze und ein Stück Papier, auf dem jemand seine Unterschrift geübt hat.','There is a bag under the tree. In it are a comb, half a candle, and a piece of paper on which someone has practiced his signature.'],
  ['K','Ein gefährlicher Feind weniger.','One less dangerous enemy.',ubSi],['K','Er hat für sie geübt, wie man seinen Namen schreibt.','He was practicing how to write his name for her.',ubOh]],
 ubUtas:[['K','Dein Vater war kein Held, der gefallen ist. Er hat am Grenzweg auf dich gewartet. Ich habe ihn der Wache verraten.','Your father wasn’t a hero who fell. He was waiting for you on the Border Road. I gave him up to the guards.'],
  ['','Kael stellt die Tasche hin. Ulrike macht sie nicht auf. Sie hält sie nur fest.','Kael sets down the bag. Ulrike doesn’t open it. She just holds on to it.'],
  ['Ulrike','Geh.','Go.'],['','Als Kael geht, ist der Ofen hinter {ihm|ihr} aus.','As Kael leaves, the oven behind {him|her} has gone out.']],
 ubUzu:[['','Der Ofen ist kalt. Ulrike sieht nicht auf.','The oven is cold. Ulrike doesn’t look up.']],

 /* Skadi */
 ubVa:[['','Auf einem Felsen hockt eine Harpyie. Sie greift nicht an. Sie sieht an Kael vorbei ins Tal hinunter.','A harpy is crouching on a rock. She doesn’t attack. She is staring past Kael, down into the valley.'],
  ['Skadi','Eins, zwei, drei. Eins, zwei, drei. Es müssen vier sein.','One, two, three. One, two, three. There should be four.'],
  ['Skadi','Du bist die Blechkrähe mit den Schals. Du hast meiner Schwester das Nest gelassen. Die Zwiebeln hast du mitgenommen. Geschenkt.','You’re the tin crow, the one with the scarves. You left my sister her nest. You took the onions. We’ll let that go.',()=>gwM('faehrte',2)===2]],
 ubVb:[['Skadi','Ein Mann mit Hut war hier. Er hatte ein Netz und Zwiebeln. Jetzt habe ich drei Küken und einen Zwiebelgeruch.','A man with a hat was here. He had a net and some onions. Now I have three chicks and a smell of onions.'],
  ['Skadi','In der Stadt aus Stein zeigt er mein viertes. Die Krähen haben es erzählt. Wenn ich hinfliege, schießen sie.','He’s showing off my fourth in the city of stone. The crows told me. If I fly there, they’ll shoot.'],
  ['K','Ein eingesperrtes Ungeheuer. Der Orden wäre stolz auf diesen Mann.','A monster behind bars. The Order would be proud of that man.',ubSi],
  ['Skadi','Es ist acht Wochen alt.','It’s eight weeks old.',ubSi],
  ['K','Ich... sehe mir das an.','I’ll... go and take a look.',ubSi],
  ['K','Ich hole es dir zurück.','I’ll bring it back to you.',ubOh]],
 ubVvor:[['Skadi','Eins, zwei, drei. Die Stadt aus Stein. Der Mann mit dem Hut.','One, two, three. The city of stone. The man with the hat.']],
 ubSch0:[['Schausteller','Bald, {mein Herr|meine Dame}, bald! Hier entsteht die Sensation des Winters!','Soon, my good {sir|lady}, soon! The sensation of the winter is on its way!']],
 ubSch1:[['Schausteller','Hereinspaziert! Der Menschenfresser vom Bergpass! Zwei Münzen, und wer in Ohnmacht fällt, liegt umsonst!','Step right up! The man-eater of the mountain pass! Two coins, and if you faint, you lie down for free!'],
  ['','Auf dem Schild steht „MENSCHENFRESSER“. Im Käfig sitzt ein Küken und isst eine Zwiebel. Es ist etwa so groß wie Kaels Helm.','The sign says “MAN-EATER”. In the cage sits a chick, eating an onion. It is about the size of Kael’s helmet.'],
  ['','Kael zahlt und erschrickt, wie es sich gehört.','Kael pays and is duly horrified.',ubSi],
  ['','Kael zahlt. Das Küken rückt ein Stück näher ans Licht.','Kael pays. The chick shuffles a little closer to the light.',ubOh],
  ['Schausteller','Nachts schreit es. Furchtbar! Es will wohl Blut.','It screams at night. Dreadful! It must be craving blood.'],
  ['','Neben dem Käfig steht eine Kerze, sie ist längst heruntergebrannt. Das Küken sieht sie an.','There is a candle next to the cage. It burned down long ago. The chick is looking at it.']],
 ubSkauf:[['Schausteller','Neunhundert? Für den Preis bekommt Ihr das Schild dazu.','Nine hundred? For that price, I’ll throw in the sign.'],
  ['','Kael lässt das Schild stehen. Das Küken klettert {ihm|ihr} auf die Schulter und versteckt den Kopf unter dem Umhang.','Kael leaves the sign. The chick climbs onto {his|her} shoulder and hides its head under the cloak.'],
  ['K','Ich habe eine Gefahr aus der Stadt entfernt.','I have removed a danger from the city.',ubSi]],
 ubSnacht:[['','Der Marktplatz ist leer. Kael biegt zwei Stäbe auseinander. Beim dritten quietscht es.','The square is empty. Kael bends two bars apart. The third one squeaks.'],
  ['Schausteller','He! Das ist mein Menschenfresser! Männer!','Hey! That’s my man-eater! Boys!']],
 ubSfrei:[['','Die Männer laufen davon. Der Schausteller verliert seinen Hut und kommt nicht zurück, um ihn zu holen.','The men run off. The showman loses his hat and doesn’t come back for it.'],
  ['','Das Küken klettert Kael auf die Schulter und zupft {ihm|ihr} die Haare zurecht. Es findet sie sehr unordentlich.','The chick climbs onto Kael’s shoulder and starts tidying {his|her} hair. It clearly thinks it’s a mess.'],
  ['K','Ich habe das Ungeheuer verhaftet.','I have arrested the monster.',ubSi],['','Das Ungeheuer ist eingeschlafen.','The monster has fallen asleep.',ubSi]],
 ubSlass:[['K','Gute Arbeit. Das Volk muss wissen, wie ein Ungeheuer aussieht.','Good work. The people need to know what a monster looks like.'],
  ['','Das Küken streckt eine Kralle durch die Stäbe und bekommt Kaels Umhang zu fassen. Kael macht ihn vorsichtig los.','The chick reaches a claw through the bars and catches hold of Kael’s cloak. Kael gently works it loose.'],
  ['','Weit oben über den Dächern schreit etwas. Einmal, dann nicht mehr.','Far above the rooftops, something cries out. Once, and then no more.']],
 ubSch9:[['Schausteller','Zwei Münzen! Nur zwei Münzen für das kalte Grausen!','Two coins! Only two coins for a chill down your spine!']],
 ubVgib:[['','Das Küken reißt die Augen auf, fällt von Kaels Schulter und fliegt. Es fliegt sehr schlecht. Skadi fängt es trotzdem.','The chick’s eyes go wide. It falls off Kael’s shoulder and flies. It flies very badly. Skadi catches it all the same.'],
  ['Skadi','Eins. Zwei. Drei. Vier.','One. Two. Three. Four.'],
  ['','Sie sagt es noch zweimal. Dann reißt sie sich eine Feder aus.','She says it twice more. Then she plucks out one of her feathers.'],
  ['Skadi','Wenn du sie loslässt, kommt der Wind. Frag mich nicht, wie. Das ist zwischen ihm und mir.','Let go of it and the wind will come. Don’t ask me how. That’s between him and me.'],
  ['K','Ich nehme die Kapitulation an.','I accept your surrender.',ubSi],['Skadi','Du hast da Küken im Haar.','You’ve got chick in your hair.',ubSi],
  ['K','Es hat Angst im Dunkeln. Lass ein Licht brennen.','It’s afraid of the dark. Leave a light on.',ubOh],['Skadi','Dafür haben wir den Mond. Aber danke.','We have the moon for that. But thank you.',ubOh]],
 ubV9:[['Skadi','Eins, zwei, drei, vier. Das vierte stiehlt Zwiebeln. Von wem es das wohl hat.','One, two, three, four. The fourth steals onions. I wonder where it picked that up.']],
 ubRache:[['','Ein Schatten schießt über den Pass, dreht um und kommt zurück.','A shadow streaks across the pass, wheels around and comes back.'],
  ['Skadi','Die Krähen haben es erzählt. Du warst da. Du hast es angesehen. Du hast BEZAHLT!','The crows told me. You were there. You looked at it. You PAID!'],
  ['K','Ich wusste es. Man kann ihnen nicht trauen.','I knew it. You can’t trust them.',ubSi]],
 ubRacheT:[['','Skadi zieht sich auf den Felsen zurück. Sie hält einen Flügel schief.','Skadi withdraws to her rock. She is holding one wing at an angle.'],
  ['Skadi','Eins. Zwei. Drei.','One. Two. Three.']],
 ubVstumm:[['','Skadi sieht Kael nicht an. Sie zählt.','Skadi doesn’t look at Kael. She is counting.']],
 ubWeg:[['','Kael steckt die Waffe ein. Auf dem Boden liegt nichts, was nach einer Falle aussieht.','Kael puts away {his|her} weapon. There is nothing on the ground that looks like a trap.'],
  ['K','Es wollte mich hereinlegen. Bestimmt.','It was trying to trick me. Surely.',ubSi],['K','Ich hätte zuhören sollen.','I should have listened.',ubOh]],

 /* Alle vier im Lager */
 ubL1:[['','Am Feuer sitzen vier Gestalten. Kael greift zur Waffe. Eine der Gestalten greift zur Kelle.','Four figures are sitting by the fire. Kael reaches for {his|her} weapon. One of the figures reaches for the ladle.'],
  ['Walda','Setz dich. Es wird kalt.','Sit down. It’s getting cold.'],
  ['K','Was wollt ihr in meinem Lager?','What do you want in my camp?'],
  ['Skadi','Essen.','Food.'],['Sibbe','Danke sagen. Und essen. Eigentlich bin ich um die Zeit längst im Wald, wegen der Großen. Aber ich dachte, neben {einem Ritter|einer Ritterin} ist es sicher.','To say thank you. And eat. I’m usually deep in the woods by now, because of the big ones. But I figured it’s safe next to a knight.'],
  ['Muriel','Ich habe die Harfe dabei. Und einen Eimer Wasser für die Füße. Ich habe nämlich keine.','I brought my harp. And a bucket of water for my feet. Not that I have any.'],
  ['','Es gibt Suppe. Sie schmeckt nach Honig, Rauch und nassem Hund. Nox bekommt zwei Schalen und legt sich auf Sibbes Umhang, den Kael trägt.','There is soup. It tastes of honey, smoke and wet dog. Nox gets two bowls and lies down on Sibbe’s cloak, which Kael is wearing.',()=>has('wolf')&&S.party.some(m=>gwTraegt(m,'ubumhang'))],
  ['','Es gibt Suppe. Sie schmeckt nach Honig, Rauch und nassem Hund.','There is soup. It tastes of honey, smoke and wet dog.',()=>!(has('wolf')&&S.party.some(m=>gwTraegt(m,'ubumhang')))]],
 ubL2:[['Skadi','Warum hast du es eigentlich getan? Ihr Blechkrähen helft uns doch nie.','Why did you do it, anyway? You tin crows never help us.'],
  ['K','Das war keine Hilfe. Das waren vier einzelne Einsätze.','That wasn’t help. Those were four separate operations.',ubSi],
  ['Muriel','Schöne Einsätze.','Lovely operations.',ubSi],
  ['K','Ihr habt gefragt. Alle anderen habe ich nie ausreden lassen.','You asked. Everyone else, I never let finish.',ubOh],
  ['','Eine Weile knistert nur das Feuer.','For a while, there is only the crackling of the fire.',ubOh],
  ['Walda','Dann iss. Mit vollem Mund kann man gut zuhören.','Then eat. It’s easy to listen with your mouth full.',ubOh],
  ['','Später schlafen alle vier. Kael sitzt mit der Waffe auf den Knien am Rand des Lichts, mit dem Rücken zu ihnen.','Later, all four are asleep. Kael sits at the edge of the light, weapon across {his|her} knees, with {his|her} back to them.'],
  ['K','Einer muss aufpassen. Bei so vielen Ungeheuern.','Someone has to stand guard. With so many monsters about.',ubSi],
  ['','{Er|Sie} schaut die ganze Nacht in die falsche Richtung, hinaus in den Wald, damit den Ungeheuern niemand etwas tut.','All night long {he|she} looks the wrong way, out into the forest, so that no one will harm the monsters.',ubSi],
  ['','Diesmal weiß {er|sie} genau, wen {er|sie} beschützt.','This time {he|she} knows exactly who {he|she} is protecting.',ubOh],
  ['','Am Morgen sind sie fort. Der Topf ist gespült. Darin liegt ein Kochlöffel.','By morning they are gone. The pot has been washed. There is a wooden spoon in it.']]
});

/* ---------- Die erste Begegnung ---------- */
// Gibt true zurück, wenn Kael zugehört hat. Wer weitergeht, kann wiederkommen; ein Angriff beendet die Aufgabe.
async function ubTreff(ende,an,hoer,foes,intro){
  const f=S.flags;await sz(an);
  const r=await ask('Was tut Kael?',['Zuhören','Weitergehen','Angreifen']);
  if(r===0){await sz(hoer);return true}
  if(r!==2)return false;
  if(await battle(foes,{intro})!=='win')return false;
  f[ende]=9;await sz('ubWeg');save();return false}
const ubSave=()=>{sfx('ok');save()};

/* ---------- Muriel und der Witwer ---------- */
async function ubMuriel(){
  const f=S.flags;
  if(f.ubMe)return sz(f.ubMe===2?'ubM92':'ubM9');
  if(!f.ubM){if(await ubTreff('ubMe','ubMa','ubMb',['sirenep','sirene'],'Die Sirene springt vom Stein. Eine zweite taucht auf!')){f.ubM=1;ubSave()}return}
  if(f.ubM===3){await sz('ubMgib');f.ubMe=1}
  else if(f.ubM===4){
    await fadeTo(1,500);if(!isNight())S.clk=(Math.floor((S.clk||0)/DAYN))*DAYN+205;await fadeTo(0,700);
    await sz('ubMbeide');f.ubMe=2}
  else return sz('ubMvor');
  await gainGear('ubperlen','Geschenkt');healAll();save()}
async function ubWitwer(){
  const f=S.flags;
  if(f.ubMe===1||f.ubM===3)return sz('ubWi91');if(f.ubMe===2||f.ubM===4)return sz('ubWi92');if(f.ubMe===3)return sz('ubWi93');if(f.ubMe===9)return sz('ubWi94');
  if(!f.ubM)return sz('ubWi0');
  await sz('ubWi1');
  const W=[['Um die Harfe bitten',3],['Beide zusammenbringen',4]];if(S.seal)W.push(['Die Harfe dem Orden geben (400 Gold)',0]);W.push(['Später',-1]);
  const w=(W[await ask('Was wird aus der Harfe?',W.map(x=>x[0]))]||[0,-1])[1];if(w<0)return;
  if(w===0){await sz('ubWiOrden');f.ubMe=3;S.gold+=400;toast('+400 Gold');addRuf('ruf_orden',1);save();return}
  await sz(w===3?'ubWiNimm':'ubWiBeide');f.ubM=w;ubSave()}

/* ---------- Walda ---------- */
const ubTrank=()=>Math.max(1,Math.round(IT.trank.p*.6));
async function ubLaden(){
  for(;;){const p=ubTrank(),r=await ask('„Was darf es sein?“',[`Heiltrank (${p} Gold)`,`Drei Heiltränke (${p*3} Gold)`,'Nichts']),n=r===0?1:r===1?3:0;
    if(!n)return;if(S.gold<p*n){await say('Walda','Ich mache einen Preis, keine Geschenke.');continue}
    S.gold-=p*n;S.items.trank=(S.items.trank||0)+n;sfx('ok');toast(`Heiltrank ×${n}`);save()}}
async function ubWalda(){
  const f=S.flags;
  if(f.ubWe===1){if(!f.ubWl){f.ubWl=1;await sz('ubHdank');S.items.trank=(S.items.trank||0)+4;toast('Heiltrank ×4');save();return}return ubLaden()}
  if(f.ubWe===2){if(S.seal)return sz('ubHbos');await sz('ubHneu');delete f.ubWe;f.ubWs=1;f.ubW=3;ubSave();return}
  if(!f.ubW){if(await ubTreff('ubWe','ubHa','ubHb',['moorhexe'],'Die Moorhexe setzt den Topf ab. Ungern.')){f.ubW=1;ubSave()}return}
  if(f.ubW===2){await sz('ubHk');f.ubW=3;ubSave();return}
  return f.ubW===3?Nar('Walda zeigt nach Norden, zum Schilf.'):sz('ubHvor')}
async function ubKraut(){await sz('ubKr');S.flags.ubW=2;toast('Silberkraut gefunden');ubSave()}
async function ubSchilf(){
  const f=S.flags;if(f.ubW!==3||f.ubWe)return Nar('Ein leerer Topf, sauber gespült.');
  await sz('ubHhin');
  const r=S.seal?await ask('Was tut Kael mit dem Topf?',['Stehen lassen und aufpassen','Auskippen','Später']):0;
  if(r===1){await sz('ubHaus');f.ubWe=2;save();return}
  if(r!==0)return;
  await fadeTo(1,600);S.clk=(Math.floor((S.clk||0)/DAYN)+1)*DAYN+5;await fadeTo(0,700);
  await sz('ubHgut');f.ubWe=1;ubSave()}
// Kapitel 8: Fenna erinnert sich
{const alt=mdFenna;mdFenna=async function(){
  const f=S.flags,w=f.ubWe===1?f.ubWs?'ubFeSpaet':'ubFeGut':f.ubWe===2?'ubFeBos':'';
  if(!f.mdFe||f.ubFenna||!w||k8Will('k8nM'))return alt();
  f.ubFenna=1;await sz(w);save()}}

/* ---------- Sibbe und Ulrike ---------- */
async function ubSibbe(){
  const f=S.flags;
  if(f.ubSe===1){if(!f.ubSl){f.ubSl=1;await sz('ubSdank');await gainGear('ubumhang','Geschenkt');save();return}return sz('ubS9')}
  if(f.ubSe===2)return sz('ubSwart');
  if(f.ubS)return sz('ubSvor');
  if(await ubTreff('ubSe','ubSa','ubSb',['halbwolf'],'Der Halbwolf lässt die Tasche fallen!')){f.ubS=1;ubSave()}}
async function ubUlrike(){
  const f=S.flags;
  if(f.ubSe===1)return sz('ubU9');
  if(f.ubSe===2&&!S.seal){await sz('ubUwahr');f.ubSe=1;ubSave();return}
  if(f.ubSe===3&&f.ubSt)return sz('ubUzu');
  if(f.ubSe===3&&!S.seal){await sz('ubUtas');f.ubSt=1;save();return}
  if(!f.ubS||f.ubSe)return sz('ubU0');
  await sz('ubU1');
  const W=[['Den Brief geben',1],['„Er ist tapfer gestorben.“',2]];if(S.seal)W.push(['Den Brief der Wache geben',3]);W.push(['Später',0]);
  const w=(W[await ask('Kael hält den Brief in der Hand.',W.map(x=>x[0]))]||[0,0])[1];if(!w)return;
  await sz({1:'ubUgib',2:'ubUlug',3:'ubUwach'}[w]);f.ubSe=w;if(w===3)addRuf('ruf_orden',1);ubSave()}

/* ---------- Skadi und der Schausteller ---------- */
const UB_PREIS=900;
async function ubSkadi(){
  const f=S.flags;
  if(f.ubKe===1)return sz('ubV9');
  if(f.ubK===3){await sz('ubVgib');f.ubKe=1;await gainGear('ubfeder','Geschenkt');save();return}
  if(f.ubKe===3)return f.ubKr?sz('ubVstumm'):ubRache();
  if(f.ubK)return sz('ubVvor');
  if(await ubTreff('ubKe','ubVa','ubVb',['harpyie','harpyie'],'Die Harpyie stößt sich vom Felsen ab. Eine zweite antwortet!')){f.ubK=1;ubSave()}}
async function ubRache(){
  await sz('ubRache');if(await battle(['ubskadi'],{noFlee:1,intro:'Skadi stürzt sich herab!'})!=='win')return;
  S.flags.ubKr=1;await sz('ubRacheT');save()}
async function ubSchau(){
  const f=S.flags;if(!f.ubK)return sz('ubSch0');
  if(f.ubKe===3&&S.seal)return sz('ubSch9');
  if(f.ubK===1){if(S.gold<2){await sz('ubSch9');return}S.gold-=2;f.ubK=2;await sz('ubSch1');save()}
  const n=isNight(),W=[[`Freikaufen (${UB_PREIS} Gold)`,1],n?['Den Käfig aufbrechen',2]:['Nachts wiederkommen',0]];if(S.seal)W.push(['Im Käfig lassen',3]);if(n)W.push(['Später',0]);
  const w=(W[await ask('Das Küken sieht Kael an.',W.map(x=>x[0]))]||[0,0])[1];
  if(!w)return;
  if(w===3){await sz('ubSlass');f.ubKe=3;f.ubKb=S.bw||0;save();return}
  if(w===1){if(S.gold<UB_PREIS)return say('Schausteller','Mitleid nehme ich nicht in Zahlung.');S.gold-=UB_PREIS;await sz('ubSkauf')}
  else{await sz('ubSnacht');if(await battle(['raeuber','bandit','bandit'],{noFlee:1,intro:'Die Männer des Schaustellers kommen gerannt!'})!=='win')return;await sz('ubSfrei')}
  delete f.ubKe;f.ubK=3;ubSave()}

/* ---------- Seltener Angriffe ---------- */
// Wem Kael geholfen hat, dessen Art lässt ihn meistens durch (Aufruf in js/welt.js). Ganz weg bleibt niemand, sonst fehlt Erfahrung.
const UB_FRIEDE=[[id=>/^sirene/.test(id),'m','Eine Sirene winkt und taucht wieder unter.'],[id=>id==='moorhexe','w','Eine Moorhexe nickt Kael zu und rührt weiter.'],
  [id=>id==='halbwolf'||id==='halbwoelfin','s','Zwei Halbwölfe heben die Hand und gehen weiter.'],[id=>id==='harpyie','k','Hoch oben kreist eine Harpyie. Sie zählt und fliegt weiter.']],UB_RUHE=.6;
function ubFriede(E){
  if(!S||!S.flags)return false;const g=ubGut(),z=UB_FRIEDE.find(([w,k])=>g[k]&&E.some(w));
  if(!z||Math.random()>=UB_RUHE)return false;toast(z[2]);return true}

/* ---------- Auf der Karte ---------- */
const UB_LAGER=[['ubwalda',9,8],['ubsibbe',10,11],['ubmuriel',16,11],['ubskadi',15,7]];
const ubBesuch=()=>ubFrei()&&S.map==='rastplatz'&&ubAlle()&&!S.flags.ubFest&&isNight();
function ubEnts(){
  const f=S.flags,m=S.map,a=[],p=(id,x,y,o)=>a.push({id,x,y,...o}),neu=(x,y)=>p('ubzeichen',x,y,{prop:'zbzeichen'});
  if(m==='bucht'&&f.hauke&&besiedelt('bucht')){
    if(f.ubMe!==9&&f.ubMe!==3){p('ubmuriel',21,9,{look:'ubmuriel',gr:.7,talk:ubMuriel});if(!f.ubM)neu(21,9)}
    p('ubwitwer',14,12,{look:'ubwitwer',talk:ubWitwer});
    if(!f.ubMe&&(f.ubM||0)<3||f.ubMe===9)p('ubharfe',15,12,{prop:'ubharfe',talk:ubWitwer})}
  else if(m==='moor'&&f.hirte&&f.gartenIn){
    if(f.ubWe!==9){p('ubwalda',9,5,{look:'ubwalda',gr:.52,talk:ubWalda});if(!f.ubW)neu(9,5)}
    if(f.ubW===3&&!f.ubWe)p('ubplatz',15,1,{prop:'zbzeichen',talk:ubSchilf});
    if(f.ubWe===1&&!f.ubWl)p('ubtopf',15,1,{prop:'ubtopf',leer:1,talk:ubSchilf})}
  else if(m==='garten'&&f.ubW===1&&!f.ubWe)p('ubkraut',16,12,{prop:'ubkraut',talk:ubKraut});
  else if(m==='feld'&&ubKap3()){
    if(f.ubSe===3)p('ubtasche',24,10,{prop:'ubtasche',talk:()=>sz('ubTa')});
    else if(f.ubSe!==9&&!isNight()){p('ubsibbe',24,10,{look:'ubsibbe',talk:ubSibbe});if(!f.ubS)neu(24,10);if(f.ubSe===1)p('ubulrikef',25,10,{look:'ubulrike',talk:f.ubSl?()=>sz('ubU9'):ubSibbe})}}
  else if(m==='stadt'&&ubKap3()){
    if(!(f.ubSe===1&&!isNight()))p('ubulrike',6,15,{look:'ubulrike',talk:ubUlrike});
    if(f.ubKe!==9&&f.ubKe!==1){const leer=f.ubK===3;if(!leer)p('ubschau',6,11,{look:'ubschau',talk:ubSchau});if(f.ubK)p('ubkaefig',7,11,{prop:'ubkaefig',v:leer?1:0,talk:leer?()=>Nar('Der Käfig ist leer. In einer Ecke liegt eine halbe Zwiebel.'):ubSchau})}}
  else if(m==='pass'&&ubKap3()&&f.ubKe!==9){
    p('ubskadi',14,7,{look:'ubskadi',gr:.75,talk:ubSkadi});if(!f.ubK)neu(14,7);if(f.ubKe===1)p('ubkueken',13,7,{prop:'ubkueken',talk:()=>Nar('Das vierte Küken. Es sieht Kaels Taschen an, ob Zwiebeln darin sind.')})}
  else if(ubBesuch())for(const[look,x,y]of UB_LAGER)p('ubl'+look,x,y,{look,gr:{ubsibbe:1,ubwalda:.52}[look]||.68,talk:ubFest});
  return a}
{const alt=ents;ents=function(){const a=alt();if(!ubFrei())return a;const u=ubEnts();if(!u.length)return a;
  const zu=new Set(u.map(e=>e.x+','+e.y));
  return[...a.filter(e=>!(zu.has(e.x+','+e.y)&&(/^os_/.test(e.id)||S.map==='rastplatz'&&/^lgk/.test(e.id)))),...u]}}

/* ---------- Der Besuch im Lager ---------- */
async function ubFest(){
  if(!ubBesuch())return;await sz('ubL1');await fadeTo(.6,900);await sz('ubL2');
  await fadeTo(1,700);S.flags.ubFest=1;S.clk=(Math.floor((S.clk||0)/DAYN)+1)*DAYN+5;healAll();await fadeTo(0,800);
  await gainGear('ubloeffel','Gefunden');save()}
{const alt=onEnter;onEnter=async function(){const r=await alt();if(ubBesuch())await ubFest();return r}}
// Skadi wartet am Pass, sobald Kael nach ein paar Kämpfen wiederkommt
{const alt=onStep;onStep=async function(){
  const f=S&&S.flags;if(f&&S.map==='pass'&&f.ubKe===3&&!f.ubKr&&ubFrei()&&mode==='walk'&&!zbRuhe()&&(S.bw||0)-(f.ubKb||0)>=2&&Math.abs(S.x-14)+Math.abs(S.y-7)<=6)return ubRache();
  return alt()}}

/* ---------- Ziele ---------- */
{const alt=fqSide;fqSide=function(){
  const s=alt();if(!ubFrei())return s;
  const f=S.flags,z=(k,t,map,id)=>s.push(nz(k,t,{map,id}));
  if(f.ubM&&!f.ubMe)f.ubM>=3?z('ubm','Muriels Harfe: Die Harfe zu der Sirene am Strand der Möwenbucht bringen.','bucht','ubmuriel'):z('ubm','Muriels Harfe: In der Möwenbucht zupft abends jemand an einer Harfe. Finde heraus, wer.','bucht','ubwitwer');
  if(f.ubW&&!f.ubWe)f.ubW===1?z('ubw','Waldas Topf: Silberkraut im Kräutergarten im Nebelwald pflücken.','garten','ubkraut'):f.ubW===2?z('ubw','Waldas Topf: Das Silberkraut zur Moorhexe Walda ins Irrmoor bringen.','moor','ubwalda'):z('ubw','Waldas Topf: Den Topf ganz im Norden des Irrmoors ans Schilf stellen.','moor','ubplatz');
  if(f.ubWe===1&&!f.ubWl)z('ubw','Waldas Topf: Der Moorhexe Walda erzählen, dass der Topf leer ist.','moor','ubwalda');
  if(f.ubWe===2&&!S.seal)z('ubw','Waldas Topf: Es war kein Gift. Sprich noch einmal mit Walda im Irrmoor.','moor','ubwalda');
  if(f.ubS&&!f.ubSe)z('ubs','Sibbes Brief: Den Brief zu Ulrike bringen, der Bäckerin in Aurenhall.','stadt','ubulrike');
  if(f.ubSe===1&&!f.ubSl)z('ubs','Sibbes Brief: Tagsüber am Grenzweg nach Sibbe und Ulrike sehen.','feld','ubsibbe');
  if((f.ubSe===2||f.ubSe===3&&!f.ubSt)&&!S.seal)z('ubs','Sibbes Brief: Ulrike in Aurenhall die Wahrheit sagen.','stadt','ubulrike');
  if(f.ubK===3&&!f.ubKe)z('ubk','Das vierte Küken: Das Küken zu Skadi auf den Bergpass bringen.','pass','ubskadi');
  else if(f.ubK&&!f.ubKe||f.ubKe===3&&!S.seal)z('ubk','Das vierte Küken: In Aurenhall zeigt ein Schausteller einen „Menschenfresser“ im Käfig.','stadt','ubschau');
  if(ubAlle()&&!f.ubFest)s.push(nz('ubl','Vier Gäste: Besuch nachts dein eigenes Lager. Jemand hat dort Feuer gemacht.'));
  return s}}

/* ---------- Ruf in den Orten ---------- */
RF_TAT.bucht.push([f=>f.ubMe===2,1,'Freitags spielt vor dem Steg eine Harfe. Man sagt, du hast das eingefädelt.','A harp plays by the pier on Fridays. They say you arranged it.'],[f=>f.ubMe===3,-1,'Der alte Witwer sitzt abends im Dunkeln. Du hast ihm die Harfe genommen.','The old widower sits in the dark at night. You took his harp away.']);
RF_TAT.stadt.push([f=>f.ubSe===1,1,'Ulrike aus der Backstube lacht wieder. Sie sagt, du warst es.','Ulrike from the bakery is laughing again. She says it was your doing.']);
for(const m of['bucht','stadt'])for(const z of RF_TAT[m])I18N_D[z[2]]??=z[3];

/* ---------- Tagebuch ---------- */
TB.push(
 {k:'ubm1',w:f=>(f.ubMe===1||f.ubMe===2)&&!f.route,n:'Die Harfe',t:['Ich habe eine Sirene durch Strenge gezähmt. Sie hat mir dafür eine Kette geschenkt. Bestimmt aus Furcht.'],r:'Sie hatte keine Furcht. Sie hat sich gefreut.'},
 {k:'ubm3',w:f=>f.ubMe===3,n:'Die Harfe',t:['Ich habe einen Mann von einer verhexten Harfe befreit. Er hat sich nicht bedankt. Er hat nur die Tür zugemacht.'],r:'Es war die Stimme seiner Frau. Ich habe sie für vierhundert Gold verkauft.'},
 {k:'ubw1',w:f=>f.ubWe===1&&!f.ubWs&&!f.route,n:'Der Topf',t:['Ich habe einen Hexentrank ans Schilf gestellt, um zu sehen, was passiert. Das Moor hat ihn getrunken und den Topf gespült. Ich habe es niemandem erzählt.'],r:'Neun Kinder haben daraus gegessen.'},
 {k:'ubw2',w:f=>f.ubWe===2&&!f.route,n:'Der Topf',t:['Ich habe einen Gifttrank vernichtet. Er roch nach Honig. Das Böse riecht oft nach Honig.'],r:'Es war Suppe.'},
 {k:'ubs1',w:f=>f.ubSe===1&&!f.route,n:'Der Brief',t:['Ein Halbwolf und eine Bäckerin sitzen mittags am Grenzweg. Ich habe sie unter Beobachtung gestellt. Es ist ein sehr langweiliger Fall. Ich gehe trotzdem jeden Tag hin.'],r:'Ich wollte nur sehen, wie jemand nach Hause kommt.'},
 {k:'ubs2',w:f=>f.ubSe===2,n:'Der Brief',t:['Ich habe einer Tochter gesagt, ihr Vater sei tapfer gestorben. Das war gnädig von mir. Den Brief habe ich noch. Er ist schwerer, als er aussieht.'],r:'Er hat jeden Tag gewartet.'},
 {k:'ubs3',w:f=>f.ubSe===3,n:'Der Brief',t:['Ich habe den Schlupfwinkel eines Halbwolfs gemeldet. Er hatte ihn selbst aufgeschrieben. Sehr unvorsichtig von ihm.'],r:'Er hat ihn für seine Tochter aufgeschrieben.'},
 {k:'ubk1',w:f=>f.ubKe===1&&!f.route,n:'Das vierte Küken',t:['Ich habe einen Menschenfresser aus Aurenhall entfernt. Er hat unterwegs auf meiner Schulter geschlafen. Ich bin sehr leise gegangen, um ihn nicht zu reizen.'],r:'Ich bin leise gegangen, damit es weiterschläft.'},
 {k:'ubk3',w:f=>f.ubKe===3&&!f.route,n:'Das vierte Küken',t:['In Aurenhall zeigt ein Mann ein Ungeheuer. Ich habe Eintritt gezahlt. Es hat mich am Umhang festgehalten. Wahrscheinlich wollte es zubeißen.'],r:'Es hatte Angst im Dunkeln.'},
 {k:'ubfest',w:f=>f.ubFest,n:'Vier Gäste',t:['Vier Ungeheuer in meinem Lager. Ich habe die ganze Nacht Wache gehalten. Niemandem ist etwas passiert. Damit bin ich sehr zufrieden.'],r:'Ich habe sie bewacht. Nicht mich vor ihnen.'});

/* ---------- Abspann ---------- */
const UB_ABS={
 alle:{n:'Vier Gäste',ton:'abend',bg:['wald'],p:[['feuer',150]],f:[['ubsibbe',96,'idle'],['ubulrike',196,'idle',1]],t:['Einmal im Jahr brennt am alten Lagerplatz ein Feuer. Eine Hexe kocht, eine Sirene spielt, eine Harpyie zählt, und ein Vater kommt mit seiner Tochter. Ein Platz bleibt immer frei.','Once a year, a fire burns at the old campsite. A witch cooks, a siren plays, a harpy counts, and a father comes with his daughter. One seat is always left empty.']},
 gut:{n:'Wer gefragt hat',ton:'abend',bg:['wald'],p:[['feuer',150]],t:['Am Rand der Wälder erzählen sich die Ungeheuer eine Geschichte. Sie handelt von einem Menschen in Rüstung, der einmal stehen blieb und zuhörte. Die Jungen glauben sie nicht.','At the edge of the woods, the monsters tell each other a story. It is about a human in armor who once stopped and listened. The young ones don’t believe it.']},
 bos:{n:'Wer gefragt hat',ton:'nacht',bg:['wald'],t:['Am Rand der Wälder haben die Ungeheuer aufgehört, Menschen um etwas zu bitten. Einmal hat es eines versucht.','At the edge of the woods, the monsters have stopped asking humans for anything. One of them tried it once.']}};
for(const k in UB_ABS)I18N_D[UB_ABS[k].t[0]]=UB_ABS[k].t[1];
{const alt=absTafeln;absTafeln=function(art){
  const T_=alt(art),f=S.flags,g=ubGut(),e=ubAlle()?'alle':g.m||g.w||g.s||g.k?'gut':[f.ubMe,f.ubWe,f.ubSe,f.ubKe].some(x=>x)?'bos':'';
  if(e&&T_.length&&!T_.some(t=>t.ub))T_.splice(Math.max(0,T_.length-1),0,{...UB_ABS[e],ub:1,t:UB_ABS[e].t[0]});return T_}}

/* ---------- Englisch ---------- */
for(const x of FAEH.ubskadi){I18N_D[x.n[0]]??=x.n[1];if(x.v)fRegel('{0} '+x.v[0],'{0} '+x.v[1])}
wrEN({
 Witwer:'Widower',Schausteller:'Showman','Muriels Perlenkette':'Muriel’s Pearl Necklace','Sibbes Reiseumhang':'Sibbe’s Traveling Cloak','Skadis Schwungfeder':'Skadi’s Flight Feather','Waldas Kochlöffel':'Walda’s Wooden Spoon',
 'am Tag noch schneller':'even faster by day','ein Windstoß trifft einmal je Kampf alle Gegner':'a gust of wind hits all enemies once per battle','Skadis Feder zittert. Ein Windstoß fährt durch die Reihen!':'Skadi’s feather trembles. A gust of wind tears through the ranks!',
 '„Vier Schnäbel! Ich zähle jeden Abend vier!“':'“Four beaks! Every night I count four!”','*Ihr Schrei bricht sich an den Felsen*':'*Her cry echoes off the rocks*','„Du hast Eintritt bezahlt!“':'“You paid admission!”',
 'Eine Harpyie vom Bergpass. Sie greift ohne jeden Grund Ritter an.':'A harpy from the mountain pass. She attacks knights for no reason at all.','Skadi, Mutter von vier Küken. Sie hatte einen Grund, und sie hat ihn Kael sogar vorher erklärt.':'Skadi, mother of four chicks. She had a reason, and she had even explained it to Kael beforehand.',
 'Was tut Kael?':'What does Kael do?',Zuhören:'Listen',Weitergehen:'Walk on',Angreifen:'Attack',Später:'Later',
 'Die Sirene springt vom Stein. Eine zweite taucht auf!':'The siren leaps off her stone. A second one surfaces!','Die Moorhexe setzt den Topf ab. Ungern.':'The bog witch puts down her pot. Reluctantly.','Der Halbwolf lässt die Tasche fallen!':'The half-wolf drops his bag!','Die Harpyie stößt sich vom Felsen ab. Eine zweite antwortet!':'The harpy launches off her rock. A second one answers!',
 'Was wird aus der Harfe?':'What becomes of the harp?','Um die Harfe bitten':'Ask for the harp','Beide zusammenbringen':'Bring the two together','Die Harfe dem Orden geben (400 Gold)':'Give the harp to the Order (400 gold)',
 '„Was darf es sein?“':'“What’ll it be?”',Nichts:'Nothing','Ich mache einen Preis, keine Geschenke.':'I said a discount, not a gift.','Walda zeigt nach Norden, zum Schilf.':'Walda points north, toward the reeds.','Silberkraut gefunden':'Found silverwort','Ein leerer Topf, sauber gespült.':'An empty pot, washed clean.',
 'Was tut Kael mit dem Topf?':'What does Kael do with the pot?','Stehen lassen und aufpassen':'Leave it and keep watch',Auskippen:'Pour it out',
 'Kael hält den Brief in der Hand.':'Kael is holding the letter.','Den Brief geben':'Give her the letter','„Er ist tapfer gestorben.“':'“He died bravely.”','Den Brief der Wache geben':'Give the letter to the guard',
 'Das Küken sieht Kael an.':'The chick looks at Kael.','Den Käfig aufbrechen':'Break open the cage','Nachts wiederkommen':'Come back at night','Im Käfig lassen':'Leave it in the cage','Mitleid nehme ich nicht in Zahlung.':'I don’t take pity as payment.','Die Männer des Schaustellers kommen gerannt!':'The showman’s men come running!','Skadi stürzt sich herab!':'Skadi dives from the sky!',
 'Eine Sirene winkt und taucht wieder unter.':'A siren waves and slips back under.','Eine Moorhexe nickt Kael zu und rührt weiter.':'A bog witch nods to Kael and goes on stirring.','Zwei Halbwölfe heben die Hand und gehen weiter.':'Two half-wolves raise a hand and walk on.','Hoch oben kreist eine Harpyie. Sie zählt und fliegt weiter.':'A harpy circles high above. She counts and flies on.',
 'Der Käfig ist leer. In einer Ecke liegt eine halbe Zwiebel.':'The cage is empty. Half an onion lies in one corner.','Das vierte Küken. Es sieht Kaels Taschen an, ob Zwiebeln darin sind.':'The fourth chick. It is eyeing Kael’s pockets, in case there are onions in them.',
 'Muriels Harfe: Die Harfe zu der Sirene am Strand der Möwenbucht bringen.':'Muriel’s Harp: Take the harp to the siren on the beach at Gull Bay.','Muriels Harfe: In der Möwenbucht zupft abends jemand an einer Harfe. Finde heraus, wer.':'Muriel’s Harp: Someone in Gull Bay plucks a harp in the evenings. Find out who.',
 'Waldas Topf: Silberkraut im Kräutergarten im Nebelwald pflücken.':'Walda’s Pot: Pick silverwort in the herb garden in Mistwood.','Waldas Topf: Das Silberkraut zur Moorhexe Walda ins Irrmoor bringen.':'Walda’s Pot: Take the silverwort to Walda the bog witch in the Misty Bog.','Waldas Topf: Den Topf ganz im Norden des Irrmoors ans Schilf stellen.':'Walda’s Pot: Leave the pot by the reeds at the northern edge of the Misty Bog.',
 'Waldas Topf: Der Moorhexe Walda erzählen, dass der Topf leer ist.':'Walda’s Pot: Tell Walda the bog witch that the pot is empty.','Waldas Topf: Es war kein Gift. Sprich noch einmal mit Walda im Irrmoor.':'Walda’s Pot: It wasn’t poison. Talk to Walda in the Misty Bog again.',
 'Sibbes Brief: Den Brief zu Ulrike bringen, der Bäckerin in Aurenhall.':'Sibbe’s Letter: Take the letter to Ulrike, the baker in Aurenhall.','Sibbes Brief: Tagsüber am Grenzweg nach Sibbe und Ulrike sehen.':'Sibbe’s Letter: Look in on Sibbe and Ulrike on the Border Road by day.','Sibbes Brief: Ulrike in Aurenhall die Wahrheit sagen.':'Sibbe’s Letter: Tell Ulrike in Aurenhall the truth.',
 'Das vierte Küken: Das Küken zu Skadi auf den Bergpass bringen.':'The Fourth Chick: Take the chick to Skadi on the mountain pass.','Das vierte Küken: In Aurenhall zeigt ein Schausteller einen „Menschenfresser“ im Käfig.':'The Fourth Chick: A showman in Aurenhall is exhibiting a “man-eater” in a cage.','Vier Gäste: Besuch nachts dein eigenes Lager. Jemand hat dort Feuer gemacht.':'Four Guests: Visit your own camp at night. Someone has lit a fire there.',
 'Die Harfe':'The Harp','Der Topf':'The Pot','Der Brief':'The Letter','Das vierte Küken':'The Fourth Chick','Vier Gäste':'Four Guests','Wer gefragt hat':'The Ones Who Asked',
 'Ich habe eine Sirene durch Strenge gezähmt. Sie hat mir dafür eine Kette geschenkt. Bestimmt aus Furcht.':'I have tamed a siren through sheer strictness. She gave me a necklace for it. Out of fear, no doubt.','Sie hatte keine Furcht. Sie hat sich gefreut.':'She wasn’t afraid. She was happy.',
 'Ich habe einen Mann von einer verhexten Harfe befreit. Er hat sich nicht bedankt. Er hat nur die Tür zugemacht.':'I freed a man from a bewitched harp. He did not thank me. He only shut the door.','Es war die Stimme seiner Frau. Ich habe sie für vierhundert Gold verkauft.':'It was his wife’s voice. I sold it for four hundred gold.',
 'Ich habe einen Hexentrank ans Schilf gestellt, um zu sehen, was passiert. Das Moor hat ihn getrunken und den Topf gespült. Ich habe es niemandem erzählt.':'I left a witch’s brew by the reeds to see what would happen. The bog drank it and washed the pot. I haven’t told anyone.','Neun Kinder haben daraus gegessen.':'Nine children ate from it.',
 'Ich habe einen Gifttrank vernichtet. Er roch nach Honig. Das Böse riecht oft nach Honig.':'I destroyed a poison. It smelled of honey. Evil often smells of honey.','Es war Suppe.':'It was soup.',
 'Ein Halbwolf und eine Bäckerin sitzen mittags am Grenzweg. Ich habe sie unter Beobachtung gestellt. Es ist ein sehr langweiliger Fall. Ich gehe trotzdem jeden Tag hin.':'A half-wolf and a baker sit by the Border Road at noon. I have placed them under observation. It is a very dull case. I go there every day all the same.','Ich wollte nur sehen, wie jemand nach Hause kommt.':'I just wanted to see someone come home.',
 'Ich habe einer Tochter gesagt, ihr Vater sei tapfer gestorben. Das war gnädig von mir. Den Brief habe ich noch. Er ist schwerer, als er aussieht.':'I told a daughter that her father died bravely. It was merciful of me. I still have the letter. It is heavier than it looks.','Er hat jeden Tag gewartet.':'He waited every day.',
 'Ich habe den Schlupfwinkel eines Halbwolfs gemeldet. Er hatte ihn selbst aufgeschrieben. Sehr unvorsichtig von ihm.':'I reported a half-wolf’s hideout. He had written it down himself. Very careless of him.','Er hat ihn für seine Tochter aufgeschrieben.':'He wrote it down for his daughter.',
 'Ich habe einen Menschenfresser aus Aurenhall entfernt. Er hat unterwegs auf meiner Schulter geschlafen. Ich bin sehr leise gegangen, um ihn nicht zu reizen.':'I removed a man-eater from Aurenhall. It slept on my shoulder along the way. I walked very quietly, so as not to provoke it.','Ich bin leise gegangen, damit es weiterschläft.':'I walked quietly so it could go on sleeping.',
 'In Aurenhall zeigt ein Mann ein Ungeheuer. Ich habe Eintritt gezahlt. Es hat mich am Umhang festgehalten. Wahrscheinlich wollte es zubeißen.':'A man in Aurenhall is exhibiting a monster. I paid admission. It caught hold of my cloak. It was probably trying to bite.','Es hatte Angst im Dunkeln.':'It was afraid of the dark.',
 'Vier Ungeheuer in meinem Lager. Ich habe die ganze Nacht Wache gehalten. Niemandem ist etwas passiert. Damit bin ich sehr zufrieden.':'Four monsters in my camp. I stood guard all night. No one came to any harm. I am very pleased with that.','Ich habe sie bewacht. Nicht mich vor ihnen.':'I was guarding them. Not myself from them.'});
fRegel('Freikaufen ({0} Gold)','Buy its freedom ({0} gold)');fRegel('Heiltrank ({0} Gold)','Healing Potion ({0} gold)');fRegel('Drei Heiltränke ({0} Gold)','Three Healing Potions ({0} gold)');
