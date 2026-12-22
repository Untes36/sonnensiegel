// Sunseal · Figuren und Kacheln (alles selbst gezeichnet)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig.
/* ---------- Figuren ---------- */
const LK={
 kael:{pid:'kael',hair:'#f2c84b',hs:'back',skin:'#f1c9a0',cape:'#2b49b8',legs:'#5a5e78',boots:'#4a3020',hero:1,scarf:'#c8342c'},
 kaela:{pid:'kaela',hair:'#e8893a',hs:'long',fem:1,skin:'#f7d8c0',cape:'#2b49b8',legs:'#cfc6d4',boots:'#5a3426',hero:1},
 lyra:{pid:'lyra',hair:'#c8452f',hs:'braid',fem:1,skin:'#f3d0ae',legs:'#e8e2d0',boots:'#7a5a3a'},
 ivette:{pid:'ivette',hair:'#2a1e1a',hs:'long',fem:1,skin:'#f3d6b8',legs:'#f0ece0',boots:'#8a7a5a'},
 cassian:{pid:'cassian',hair:'#4a2e1c',hs:'short',skin:'#f0caa4',cape:'#8a1a2a',legs:'#4a3a40',boots:'#2a1e16'},
 kultist:{hair:'#1a1a1a',hs:'short',skin:'#d8b8a0',a:{t:'robe',c:'#1a0c22',trim:'#5a2a7a',sash:'#d02040'},h:{t:'kapuze',c:'#120818'},w:{t:'stab',c:'#2a1a2a',o:'#d02040'},legs:'#1a1020'},
 kultistin:{hair:'#3a1a2a',hs:'long',fem:1,skin:'#e8c8b0',a:{t:'robe',c:'#22102c',trim:'#7a3a9a',sash:'#d02040'},h:{t:'kapuze',c:'#160a1e'},w:{t:'stab',c:'#2a1a2a',o:'#ff4a5a'}},
 tarek:{pid:'tarek',hair:'#d6dae2',hs:'long',skin:'#d8a882',a:{t:'leder',c:'#5a5048'},cape:'#4a4a52',w:{t:'schwert',c:'#9aa0aa'},legs:'#2a2420',boots:'#1a1410'},
 praediger:{hair:'#c8c8c8',hs:'short',beard:'#c8c8c8',skin:'#c8a890',a:{t:'robe',c:'#2a1238',trim:'#d02040',sash:'#d02040'},h:{t:'kapuze',c:'#1a0a24'},w:{t:'stab',c:'#1a0a1a',o:'#ff2a4a',wing:1},legs:'#1a1020'},
 hedda:{hair:'#d8d0c0',hs:'long',fem:1,skin:'#d8b090',a:{t:'robe',c:'#4a6a3a',trim:'#8a6a3a',sash:'#7a5030'},h:{t:'kapuze',c:'#3a5a2a'},w:{t:'stock'}},
 wurzelh:{hair:'#5a3a1a',hs:'short',beard:'#5a3a1a',skin:'#d9a37a',a:{t:'tunic',c:'#6a5030'},cape:'#3a5a2a',legs:'#4a3a2a',h:{t:'hut',c:'#4a6a3a'}},
 benedikt:{hair:'#8a6a4a',hs:'short',skin:'#f0c8a0',a:{t:'robe',c:'#f6f0dc',trim:'#e0a92c',sash:'#e0a92c'},legs:'#8a7a5a',w:{t:'stab',c:'#e0a92c',o:'#fff4c0'}},
 magnus:{hair:'#cbbd94',hs:'back',beard:'#b4a47c',skin:'#e8bf98',a:{t:'platte',c:'#e8dcb8',tab:'#8a1a2a',trim:'#e0a92c'},w:{t:'lang',c:'#dfe6ee'},cape:'#8a1a2a',legs:'#4a3a40'},
 koenigsritter:{hair:'#6a4a2a',hs:'short',skin:'#f0c8a0',a:{t:'platte',c:'#c8ccd8',tab:'#8a1a2a',trim:'#e0a92c'},h:{t:'helm',c:'#d8c070'},w:{t:'schwert',c:'#cfd6e0'},cape:'#8a1a2a',legs:'#4a3a40'},
 sigrun:{pid:'sigrun',hair:'#e8e0c8',hs:'long',fem:1,skin:'#e0b088',cape:'#6a3a2a',legs:'#4a3a30',boots:'#2a1e16'},
 oda:{hair:'#d8d8d8',hs:'long',fem:1,skin:'#ecc8a8',a:{t:'robe',c:'#f0ece0',trim:'#6a8ac8',sash:'#6a8ac8'},h:{t:'kapuze',c:'#e8e4d8'},w:{t:'stock'}},
 nonne:{hair:'#6a4a2a',hs:'long',fem:1,skin:'#f3d0ae',a:{t:'robe',c:'#d8d0c0',trim:'#6a8ac8'},h:{t:'kapuze',c:'#c8c0b0'}},
 bergfuehrer:{hair:'#6a5a4a',hs:'short',beard:'#9a8a7a',skin:'#d9a37a',a:{t:'leder',c:'#7a5a3a'},cape:'#5a6a7a',h:{t:'hut',c:'#5a4a3a'},legs:'#4a4038',w:{t:'stock'}},
 fluechtling:{hair:'#5a4a3a',hs:'short',skin:'#e0b090',a:{t:'tunic',c:'#6a7a8a'},cape:'#4a4a5a',legs:'#4a4038'},
 fluechtlingin:{hair:'#8a6a4a',hs:'long',fem:1,skin:'#f0c8a0',a:{t:'robe',c:'#7a6a8a',trim:'#a09ab0'},cape:'#5a5a6a'},
 holzfaeller:{hair:'#7a3a1a',hs:'short',beard:'#7a3a1a',skin:'#d9a37a',a:{t:'tunic',c:'#9a3a2a'},legs:'#3a3a4a',w:{t:'axt',c:'#a8aab4'}},
 wolf:{dog:1,body:'#9a9aa6',dark:'#5a5a66'},
 bandit:{hair:'#3a2a1a',hs:'short',beard:'#3a2a1a',skin:'#d9a37a',a:{t:'leder',c:'#5a4030'},h:{t:'kapuze',c:'#3a3028'},w:{t:'krumm',c:'#b8bcc4'},cape:'#4a2a22',legs:'#2a2420'},
 banditin:{hair:'#8a2a1a',hs:'long',fem:1,skin:'#f0c8a0',a:{t:'leder',c:'#4a3a2a'},w:{t:'speer',c:'#a8aab4'},cape:'#5a2020',legs:'#3a2a22'},
 raeuber:{hair:'#1a1a1a',hs:'short',beard:'#1a1a1a',skin:'#c99070',a:{t:'kette',c:'#6a6a72'},h:{t:'hut',c:'#2a1a14'},w:{t:'axt',c:'#c0c4cc'},cape:'#6a1a1a',legs:'#2a2420'},
 jost:{hair:'#1a1a1a',hs:'short',beard:'#5a5a5a',skin:'#c99070',a:{t:'leder',c:'#2a2a2a',trim:'#a08030'},h:{t:'hut',c:'#1a1a1a'},w:{t:'krumm',c:'#e0e4ec'},cape:'#2a1a3a',legs:'#1a1a20'},
 urdrache:{mon:'wyrm',dog:1,body:'#8a2a2a',dark:'#4a1414'},
 golem:{mon:'golem',dog:1,body:'#8a8478',dark:'#5a5448'},golemb:{mon:'golem',dog:1,body:'#6a7a5a',dark:'#3a4a32',moss:1},skelett:{mon:'skelett',dog:1,body:'#e8e0c8',dark:'#a89c80'},
 schrat:{mon:'schrat',dog:1,body:'#6a4a2a',dark:'#3a2a1a'},harpyie:{mon:'harpyie',dog:1,body:'#8a3a6a',dark:'#4e1a3e',hair:'#a8283a'},sturmk:{mon:'sturmk',dog:1,body:'#2c3c84',dark:'#18204e'},kroete:{mon:'kroete',dog:1,body:'#5a7a3a',dark:'#34481e'},
 morla:{pid:'morla',hair:'#2a1a3a',hs:'long',fem:1,skin:'#ead2bc',legs:'#2a1a2a',boots:'#3a2a2a'},
 schleim:{mon:'schleim',dog:1,body:'#5ac85a',dark:'#2a7a3a'},schlick:{mon:'schleim',dog:1,body:'#6a7a3a',dark:'#3a4220'},
 spinne:{mon:'spinne',dog:1,body:'#3a2a2a',dark:'#1a1212'},flatter:{mon:'flatter',dog:1,body:'#4a3a5a',dark:'#2a1a34'},
 kraehe:{mon:'kraehe',dog:1,body:'#2e2c38',dark:'#16141c'},kraeheb:{mon:'kraehe',dog:1,body:'#3c2838',dark:'#1c1018',big:1},aschhund:{dog:1,body:'#6a5e56',dark:'#3a302a'},aschwurm:{mon:'wurm',dog:1,body:'#6a5a50',dark:'#3a2e28'},
 rudger:{hair:'#8a8a8a',hs:'short',beard:'#a0a0a0',skin:'#d9a37a',a:{t:'kette',c:'#9aa0ac',tab:'#2b49b8',trim:'#e0a92c'},w:{t:'schwert',c:'#cfd6e0'},cape:'#2b49b8',legs:'#5a5a6a'},
 wurzler:{mon:'wurzler',dog:1,body:'#6a4a2a',dark:'#3a2614'},tinte:{mon:'schleim',dog:1,body:'#2a3a6a',dark:'#141c3a'},archivar:{mon:'archivar',dog:1,body:'#e0d8c0',dark:'#4a3a5a'},
 krabbe:{mon:'krabbe',dog:1,body:'#c84a2a',dark:'#7a2a1a'},wyrm:{mon:'wyrm',dog:1,body:'#7a8a9a',dark:'#4a5868'},
 hehler:{hair:'#3a3a3a',hs:'short',skin:'#e0b898',a:{t:'tunic',c:'#3a3a4a'},cape:'#2a2a3a',h:{t:'kapuze',c:'#2a2a34'},legs:'#2a2a30'},
 einsiedler:{hair:'#a0a0a0',hs:'long',beard:'#a0a0a0',skin:'#d8b090',a:{t:'robe',c:'#5a5a3a',trim:'#7a7a4a'},w:{t:'stock'}},
 torf:{hair:'#4a3a2a',hs:'short',skin:'#d8a880',a:{t:'tunic',c:'#5a4a3a',bare:1},legs:'#3a2a1a',w:{t:'gabel'}},
 korb:{hair:'#6a5a3a',hs:'long',fem:1,skin:'#e8c0a0',a:{t:'robe',c:'#7a6a4a',trim:'#a09060'},w:{t:'korb'}},
 ritter:{hair:'#8a6a4a',hs:'short',skin:'#f0c8a0',a:{t:'platte',c:'#c8ccd8',tab:'#2b49b8',trim:'#e0a92c'},h:{t:'helm',c:'#b8bcc8'},w:{t:'schwert',c:'#cfd6e0'},cape:'#2b49b8',legs:'#5a5e78'},
 inquis:{hair:'#2a2a2a',hs:'short',skin:'#e8c0a0',a:{t:'robe',c:'#8a1a1a',trim:'#e0a92c',sash:'#e0a92c'},h:{t:'kapuze',c:'#6a1010'},w:{t:'stab',c:'#5a3a1a',o:'#ff6a4a'}},
 waechter:{hair:'#e0c060',hs:'short',skin:'#f0c8a0',a:{t:'platte',c:'#e0c060',tab:'#f6f0dc',trim:'#ffffff'},h:{t:'helm',c:'#e0a92c'},w:{t:'speer'},cape:'#f6f0dc',legs:'#8a7a5a'},
 brann:{pid:'brann',hair:'#5b3a22',hs:'wild',beard:'#5b3a22',skin:'#d9a37a',legs:'#3f3a36',boots:'#2c2018'},
 aurel:{hair:'#e8e8e8',hs:'short',beard:'#e8e8e8',skin:'#efc9a4',a:{t:'robe',c:'#f6f0dc',trim:'#e0a92c',sash:'#e0a92c'},h:{t:'mitra',c:'#e0a92c'},w:{t:'stab',c:'#e0a92c',o:'#fff4c0',wing:1}},
 haendlerin:{hair:'#7a3a2a',hs:'long',fem:1,skin:'#f0c8a0',a:{t:'robe',c:'#3a7a6a',trim:'#e0c080'}},
 wirt:{hair:'#3a2a1a',hs:'short',beard:'#3a2a1a',skin:'#e8b890',a:{t:'tunic',c:'#e8e0d0'},belt:'#8a3a2a',legs:'#5a4a3a'},
 mara:{hair:'#c8c8c8',hs:'long',fem:1,skin:'#e8c0a0',a:{t:'robe',c:'#5a4a6a',trim:'#8a7a9a'}},
 buerger:{hair:'#a06030',hs:'short',skin:'#f0c8a0',a:{t:'tunic',c:'#4a6aa0'},legs:'#3a3a4a'},
 wache:{hair:'#888888',hs:'short',skin:'#f0c8a0',a:{t:'kette',c:'#9aa0ac',tab:'#2b49b8',trim:'#e0a92c'},h:{t:'helm',c:'#8a8c98'},w:{t:'speer'},legs:'#5a5a6a'},
 haendler:{hair:'#2a2a2a',hs:'short',beard:'#2a2a2a',skin:'#d8a880',a:{t:'tunic',c:'#8a5a9a'},h:{t:'hut',c:'#6a3a7a'},legs:'#4a3a4a'},
 bauer:{hair:'#6b4a2a',hs:'short',skin:'#e8b890',a:{t:'tunic',c:'#8a9a5a'},legs:'#5a4a3a'},
 baeuerin:{hair:'#a0703a',hs:'long',fem:1,skin:'#f0c8a0',a:{t:'robe',c:'#9a5a6a',trim:'#c8a070'}},
 gesa:{hair:'#c8c4cc',hs:'long',fem:1,skin:'#e4c0a4',a:{t:'robe',c:'#3a3450',trim:'#8a6a9a',sash:'#5a4a70'},h:{t:'hut',c:'#4a3a5c'},w:{t:'stock'}},
 alter:{hair:'#d0d0d0',hs:'short',beard:'#d0d0d0',skin:'#e0b898',a:{t:'tunic',c:'#6a6a8a'},legs:'#4a4a5a',w:{t:'stock'}},
 sammlerin:{hair:'#5a3a2a',hs:'long',fem:1,skin:'#e8c0a0',a:{t:'robe',c:'#6a8a4a',trim:'#a0b070'},w:{t:'korb'}},
 gabel:{hair:'#4a3a2a',hs:'short',beard:'#4a3a2a',skin:'#d8a880',a:{t:'tunic',c:'#7a6a4a',bare:1},legs:'#4a3a2a',w:{t:'gabel'}},
 hirte:{hair:'#3a2a1a',hs:'short',skin:'#e0b090',a:{t:'tunic',c:'#b0a080'},cape:'#6a5a3a',h:{t:'hut',c:'#7a5a3a'},legs:'#5a4a3a',w:{t:'krumm'}},
 hexe:{hair:'#c0c0c0',hs:'long',fem:1,skin:'#e0b898',a:{t:'robe',c:'#5a6a4a',trim:'#8a7a4a'},h:{t:'kapuze',c:'#3a4a2a'},w:{t:'korb'}},
 mila:{child:1,hair:'#e0b050',hs:'long',skin:'#f3d0ae',a:{c:'#c06080'},legs:'#c06080'},
 tomek:{child:1,hair:'#5a3a1a',hs:'short',skin:'#e0b090',a:{c:'#5a80b0'},legs:'#3a3a4a'},
 hanne:{child:1,hair:'#c0502a',hs:'long',skin:'#f0c8a0',a:{c:'#80a050'},legs:'#80a050'},
 serana:{pid:'serana',hair:'#a8261c',hs:'long',hmid:1,fem:1,skin:'#f2cdb0',cape:'#2a1e34',legs:'#2a2430',boots:'#1a1418'},
 wolf:{pid:'wolf',dog:1,wolf:1,body:'#211e2a',dark:'#0d0b12'},
 wolfjung:{dog:1,body:'#2a2632',dark:'#121018'},
 kind:{child:1,hair:'#806040',hs:'short',skin:'#f0c8a0',a:{c:'#d0a040'},legs:'#5a4a3a'},
 hund:{dog:1,body:'#8a6a4a',dark:'#5a442e'},
 ratte:{dog:1,body:'#6a6470',dark:'#423e48'},
 fischer:{hair:'#4a3a2a',hs:'short',beard:'#6a5a4a',skin:'#d9a37a',a:{t:'leder',c:'#c8a040'},h:{t:'kapuze',c:'#b89030'},legs:'#3a4a5a',boots:'#2a2a2a'},
 fischerin:{hair:'#8a5a3a',hs:'long',fem:1,skin:'#f0c8a0',a:{t:'robe',c:'#4a6a8a',trim:'#d0d8e0'},legs:'#3a4a5a'},
 bootsbauer:{hair:'#e0e0e0',hs:'short',beard:'#e0e0e0',skin:'#e0b090',a:{t:'tunic',c:'#6a5a4a'},belt:'#3a2a1a',legs:'#4a4038',w:{t:'stock'}},
 kapitaen:{hair:'#2a2a2a',hs:'short',beard:'#3a3a3a',skin:'#d9a37a',a:{t:'leder',c:'#2a3a6a'},cape:'#1a2a4a',h:{t:'hut',c:'#1a2236'},legs:'#2a2a3a',w:{t:'speer'}},
 gefangener:{hair:'#6a5a4a',hs:'short',beard:'#5a4a3a',skin:'#c8a080',a:{t:'tunic',c:'#7a7060',bare:1},legs:'#5a5048'},
 heilerin:{hair:'#3a2a2a',hs:'long',fem:1,skin:'#e0b898',a:{t:'robe',c:'#6a6458',trim:'#8a8070'}},
 schmied:{hair:'#2a1a10',hs:'bald',beard:'#2a1a10',skin:'#c88a60',a:{t:'leder',c:'#4a3020'},w:{t:'hammer',c:'#8a8c98'},legs:'#3a3028'},
 pilz:{hair:'#6a4a2a',hs:'short',skin:'#e8c098',a:{t:'tunic',c:'#5a6a3a'},h:{t:'kapuze',c:'#4a5a2a'},legs:'#4a4a3a',w:{t:'korb'}},
 kerze:{hair:'#5a3a2a',hs:'long',fem:1,skin:'#f0c8a8',a:{t:'robe',c:'#7a4a4a',trim:'#a07060'},w:{t:'stock'}},
 bischof:{hair:'#a0a0a0',hs:'short',skin:'#efc9a4',a:{t:'robe',c:'#f6f0dc',trim:'#c8342c',sash:'#c8342c'},h:{t:'mitra',c:'#c8342c'},w:{t:'stab',c:'#e0a92c',o:'#fff4c0'}},
 schreiber:{hair:'#4a3a2a',hs:'short',skin:'#f0d0b0',a:{t:'robe',c:'#3a3a5a',trim:'#a0a0c0'},legs:'#2a2a3a'},
 schmiedin:{hair:'#a03a1a',hs:'long',fem:1,skin:'#e0b090',a:{t:'leder',c:'#5a3a2a'},w:{t:'hammer',c:'#8a8c98'},legs:'#3a3028'},
 apothekerin:{hair:'#2a2a3a',hs:'long',fem:1,skin:'#f3d0ae',a:{t:'robe',c:'#5a2a5a',trim:'#c0a0d0'}},
 siedler:{hair:'#c09050',hs:'short',skin:'#f0c8a0',a:{t:'tunic',c:'#a07a3a'},legs:'#4a3a2a',h:{t:'hut',c:'#8a6a3a'}},
 schatten:{mon:'schatten',dog:1,body:'#1e1830',dark:'#0c0816'},nachtmahr:{mon:'schatten',dog:1,body:'#2a1830',dark:'#120814',big:1},schattenhund:{dog:1,body:'#221c30',dark:'#0e0a18'},reiter:{mon:'reiter',dog:1,body:'#1e1a30',dark:'#0c0816'},
 ausrufer:{hair:'#b07a3a',hs:'short',skin:'#f0c8a0',a:{t:'tunic',c:'#2b49b8'},belt:'#e0a92c',h:{t:'hut',c:'#e0a92c'},legs:'#5a5e78',w:{t:'stock'}},
 severus:{hair:'#2a2228',hs:'short',beard:'#2a2228',skin:'#f0d0b4',a:{t:'robe',c:'#8a1a2a',trim:'#e0a92c',sash:'#e0a92c'},cape:'#e0a92c',h:{t:'krone',c:'#f0c040'},legs:'#4a1a22',w:{t:'stab',c:'#e0a92c',o:'#fff4c0'}},
 siedlerin:{hair:'#d0a060',hs:'long',fem:1,skin:'#f3d0ae',a:{t:'robe',c:'#8a5a7a',trim:'#e0c080'}},
};
// Zeichen der drei Glaubensrichtungen, 10x10 Pixel: Sonne (Orden), Wurzelkreis (Alter Kreis), gebrochene Sonne mit Auge (Letzte Dämmerung)
const SYM={
 orden:[['#e0a92c',[[4,0,2,1],[4,9,2,1],[0,4,1,2],[9,4,1,2],[1,1,1,1],[8,1,1,1],[1,8,1,1],[8,8,1,1]]],['#c88a1c',[[3,2,4,6],[2,3,6,4]]],['#ffe07a',[[3,3,4,4]]],['#fff6c0',[[4,3,1,1]]]],
 kreis:[['#3a7a3a',[[3,0,4,1],[1,1,2,1],[7,1,2,1],[0,2,1,2],[9,2,1,2],[1,4,1,1],[8,4,1,1]]],['#6ac06a',[[3,1,4,1]]],['#7a5030',[[4,2,2,4],[2,6,6,1],[1,7,2,1],[7,7,2,1],[0,8,2,1],[8,8,2,1],[4,6,2,3]]],['#a07040',[[4,2,1,4]]]],
 daemmerung:[['#2a1238',[[0,3,10,4],[1,2,8,6],[3,1,4,8]]],['#5a2a7a',[[1,2,2,1],[7,2,2,1],[0,4,1,2],[9,4,1,2]]],['#0a0410',[[2,4,6,2],[3,3,4,4]]],['#d02040',[[4,4,2,2]]],['#ff6a7a',[[4,4,1,1]]],['#7a4a9a',[[5,0,1,3],[6,1,1,1]]]]
};
function drawSym(c,k,x,y,s=1){const L=SYM[k];if(!L)return;for(const[col,rs]of L){c.fillStyle=col;for(const[a,b,w,h]of rs)c.fillRect(Math.round(x+a*s),Math.round(y+b*s),w*s,h*s)}}
const SYMURL={};
function symURL(k){if(SYMURL[k])return SYMURL[k];const c=document.createElement('canvas');c.width=c.height=10;drawSym(c.getContext('2d'),k,0,0,1);return SYMURL[k]=c.toDataURL()}
const adjC={};
function adj(c,k){
  const key=c+k;if(adjC[key])return adjC[key];
  const n=parseInt(c.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(k>1?v+(255-v)*(k-1):v*k)));
  return adjC[key]='#'+[n>>16,(n>>8)&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('');
}
function armor(A,ar,o,back){
  const c=ar.c||'#777777',d=adj(c,.68),l=adj(c,1.3),sk=o.skin;
  const fr=o.fr||0,la=fr===1?-1:0,ra=fr===2?-1:0;
  const arms=(col,bare)=>{A(2,12,2,6+la,bare?sk:col,1);A(12,12,2,6+ra,bare?sk:col,1);A(2,18+la,2,1,sk);A(12,18+ra,2,1,sk)};
  switch(ar.t){
    case 'leder':arms(c,1);A(4,12,8,6,c,1);for(let i=0;i<5;i++)A(5+i,12+i,1,1,d);A(1,11,3,3,d,1);A(12,11,3,3,d,1);A(2,16,2,2,'#5a3a20');A(12,16,2,2,'#5a3a20');A(11,13,1,1,l);A(11,15,1,1,l);
      if(ar.studs)for(const[x,y]of[[5,15],[10,13],[10,16],[6,13],[2,12],[13,12]])A(x,y,1,1,'#e0e0ea');
      A(4,17,8,1,'#2c2018');A(7,17,2,1,'#c0a050');break;
    case 'kette':arms(c);A(4,12,8,6,c,1);for(let y=12;y<18;y+=2)for(let x=4+(y/2)%2;x<12;x+=2)A(x,y,1,1,d);
      A(2,14,2,1,d);A(12,14,2,1,d);
      if(ar.tab){A(6,12,4,8,ar.tab,1);A(7,14,2,2,ar.trim||'#e0a92c');A(7,14,1,1,'#fff4c0');A(6,19,4,1,ar.trim||'#e0a92c')}
      A(4,17,8,1,'#5a3a1a');A(4,18,2,1,c);A(10,18,2,1,c);A(10,17,2,2,'#6a4426');break;
    case 'platte':arms(c);A(4,12,8,6,c,1);A(5,13,2,3,l);A(7,12,2,5,adj(c,.86));
      A(1,11,4,3,c,1);A(11,11,4,3,c,1);A(1,13,4,1,ar.trim);A(11,13,4,1,ar.trim);
      A(2,17,2,2,d);A(12,17,2,2,d);A(4,17,8,1,ar.trim);A(8,12,1,5,adj(c,1.15));A(4,15,8,1,adj(c,.78));A(5,11,6,1,adj(c,.9));A(4,18,3,2,adj(c,.88),1);A(9,18,3,2,adj(c,.8),1);A(2,12,2,1,l);A(12,12,2,1,l);
      if(ar.gold){A(7,13,2,2,'#e0a92c');A(6,14,4,1,'#f4d060');A(4,12,8,1,'#e0a92c')}
      break;
    case 'robe':A(1,13,3,6,c,1);A(12,13,3,6,c,1);A(2,19,2,1,sk);A(12,19,2,1,sk);
      A(4,12,8,11,c,1);A(4,22,8,1,d);A(7,12,2,11,ar.trim||d);A(4,16,8,1,ar.sash||adj(ar.trim||c,.8));
      A(1,18,3,1,ar.trim||d);A(12,18,3,1,ar.trim||d);for(let x=4;x<12;x+=2)A(x,21,1,1,ar.trim||d);A(6,11,4,1,ar.trim||d);if(ar.sash)A(7,13,2,1,'#e0a92c');A(10,17,1,4,ar.sash||d);break;
    case 'schuppe':arms(d);A(4,12,8,6,c,1);for(let y=12;y<17;y+=2)for(let x=4+(y/2)%2;x<12;x+=2)A(x,y+1,2,1,d);
      A(1,11,3,3,l,1);A(12,11,3,3,l,1);A(4,17,8,1,'#3a2a18');A(7,17,2,1,'#c0a050');A(5,11,6,1,'#c0a050');for(let x=4;x<12;x+=2)A(x,13,1,1,l);break;
    default:arms(adj(c,.9),ar.bare);A(4,12,8,6,c,1);A(7,12,2,1,sk);A(4,17,8,1,o.belt||adj(c,.5));A(7,17,2,1,'#c0a050');A(5,13,1,3,adj(c,1.12));A(8,13,1,2,adj(c,.72));A(10,17,2,2,'#6a4426');
  }
  ERD(ar,'v',A,ar,back);
  if(ar.shield&&!back){A(0,13,5,7,ar.shield,1);A(1,14,3,5,adj(ar.shield,1.2));A(2,14,1,5,'#f4d060');A(1,16,3,1,'#f4d060')}
}
function weapon(A,w){
  const wood='#6a4426',st='#b0b0b8';
  switch(w.t){
    case 'schwert':A(13,8,2,8,w.c,1);A(13,7,1,1,w.c);A(12,16,4,1,'#c8a040');A(13,17,1,3,wood);A(13,20,1,1,'#c8a040');break;
    case 'lang':A(13,2,2,14,w.c,1);A(13,1,1,1,w.c);A(11,16,5,1,'#8a8c98',1);A(13,17,1,3,wood);A(13,20,1,1,'#8a8c98');break;
    case 'sonne':A(13,1,2,15,'#fff4c0',1);A(13,0,1,1,'#ffffff');A(14,3,1,10,'#f4d060');A(11,15,5,2,'#e0a92c',1);A(12,14,3,1,'#f4d060');A(13,17,1,3,'#7a4a20');A(13,20,1,1,'#e0a92c');break;
    case 'klinge':{const lf=Math.min(16,Math.round((w.L||12)*.72)),top=16-lf,tw=(w.th||3)>=3?2:1,g=w.g||'#c8a040',gs=w.gs||'cross';
      A(13,top,tw,lf,w.c,1);A(13,top-1,1,1,w.c);A(13,top,1,lf,adj(w.c,1.2));if(w.wave)for(let y=top;y<16;y+=3)A(13+tw,y,1,1,w.c);
      if(w.cv)A(12+tw,top,1,3,w.c);if(w.rune)for(let y=top+2;y<15;y+=3)A(14,y,1,1,w.rune);
      if(gs==='wide'){A(11,16,6,1,g,1);A(11,15,1,1,g);A(16,15,1,1,g)}else if(gs==='sun'){A(11,15,5,2,g,1);A(13,14,1,1,adj(g,1.3))}else{A(12,16,4,1,g)}
      if(gs==='ring')A(15,17,1,3,g);
      if(w.mond){A(10,14,2,3,g);A(9,12,1,3,g);A(16,14,2,3,g);A(17,12,1,3,g)}
      if(w.dorn){for(let y=top+1;y<15;y+=4){A(12,y,1,1,w.dorn);A(13+tw,y+2,1,1,w.dorn)}A(11,15,2,1,'#5a9a3a');A(15,15,2,1,'#5a9a3a')}
      A(13,17,1,3,w.grip||wood);A(13,20,1,1,w.gem||g);break}
    case 'stab':{A(13,3,1,21,w.c);const o=w.o,oD=adj(o,.7);
      switch(w.h){
        case 'mond':A(12,-1,1,4,o);A(13,-2,2,1,o);A(13,2,2,1,o);A(14,0,1,1,'#ffffff');break;
        case 'kristall':A(13,-3,1,6,o);A(12,0,1,3,oD);A(14,-1,1,4,oD);A(13,-3,1,2,'#ffffff');break;
        case 'ring':A(11,-1,5,1,o);A(11,-1,1,4,o);A(15,-1,1,4,o);A(11,2,5,1,o);A(13,0,1,2,o);break;
        case 'bluete':A(12,0,3,3,o,1);A(13,1,1,1,'#ffe07a');A(11,2,1,1,'#5aa04a');A(15,3,1,1,'#5aa04a');break;
        case 'stern':A(13,-3,1,6,o);A(11,0,5,1,o);A(12,-1,3,3,o);A(13,0,1,1,'#ffffff');break;
        case 'baum':A(11,-1,5,4,o,1);A(12,-2,3,1,adj(o,1.3));A(12,0,1,1,'#ffe07a');break;
        default:A(12,0,3,3,o,1);A(13,1,1,1,'#ffffff');if(w.wing){A(11,1,1,2,w.c);A(15,1,1,2,w.c)}
      }break}
    case 'beil':A(13,9,1,13,wood);A(14,9,2,4,w.c,1);A(15,9,1,4,adj(w.c,1.3));break;
    case 'doppel':A(13,6,1,16,wood);A(14,5,2,7,w.c,1);A(11,5,2,7,w.c,1);A(13,7,1,2,'#c0a050');break;
    case 'kolben':A(13,8,1,14,wood);A(12,3,3,5,w.c,1);A(11,4,1,3,w.c);A(15,4,1,3,w.c);A(13,2,1,1,w.c);break;
    case 'morgen':A(13,8,1,14,wood);A(12,3,3,4,w.c,1);A(13,1,1,2,'#e0e2ea');A(11,4,1,1,'#e0e2ea');A(15,4,1,1,'#e0e2ea');A(11,6,1,1,'#e0e2ea');A(15,6,1,1,'#e0e2ea');break;
    case 'helle':A(13,0,1,23,wood);A(13,-3,1,3,'#c8ccd8');A(13,-4,1,1,'#ffffff');A(14,2,2,6,w.c,1);A(11,2,2,2,w.c);A(13,8,1,1,'#2b49b8');break;
    case 'axt':A(13,7,1,15,wood);if(w.big){A(14,5,2,9,w.c,1);A(12,7,1,4,w.c);A(15,5,1,9,adj(w.c,1.3))}else{A(14,7,2,5,w.c,1);A(12,8,1,3,w.c)}break;
    case 'hammer':if(w.big){A(13,7,1,15,'#4a2e18');A(9,1,9,6,w.c,1);A(9,1,9,1,adj(w.c,1.3));A(11,7,5,1,'#c0a050')}else{A(13,6,1,16,wood);A(10,3,6,4,w.c,1);A(10,3,6,1,adj(w.c,1.3));A(12,7,3,1,'#c0a050')}break;
    case 'gabel':A(13,3,1,20,wood);A(12,0,1,4,st);A(14,0,1,4,st);A(13,1,1,2,st);A(12,3,3,1,st);break;
    case 'speer':A(13,2,1,21,wood);A(13,0,1,2,st);A(12,1,3,1,st);A(12,4,3,1,'#2b49b8');break;
    case 'krumm':A(13,4,1,19,wood);A(13,1,3,1,wood);A(15,2,1,3,wood);A(12,1,1,1,wood);break;
    case 'stock':A(13,14,1,9,wood);A(12,14,2,1,wood);break;
    case 'korb':A(11,15,5,4,'#b08a4a',1);A(11,16,5,1,'#8a6a3a');A(12,13,1,2,'#8a6a3a');A(14,13,1,2,'#8a6a3a');A(12,14,3,1,'#5a9a4a');break;
  }
}
const HS0={braid:'long',wild:'short',back:'short',tail:'short',curl:'short',tied:'short'};
function build(o,back){if(HS0[o.hs])o={...o,hs:HS0[o.hs]};
  const P=[],A=(x,y,w,h,c,s)=>P.push([x,y,w,h,c,s]);
  if(o.dog){const b=o.body,d=o.dark;A(1,13,2,1,b);A(0,12,1,1,b);A(3,13,9,6,b,1);A(5,14,5,2,adj(b,1.2));A(11,10,5,5,b,1);A(15,13,1,2,d);A(11,9,1,2,d);A(14,9,1,2,d);A(4,19,2,4,d);A(7,19,1,4,d);A(9,19,1,4,d);A(11,19,2,4,d);A(13,11,1,1,'EYE');return P}
  const sk=o.skin,hair=o.hair,hd=adj(hair,.65),hl=adj(hair,1.35);
  if(o.child){
    const c=(o.a&&o.a.c)||'#888888',lg=o.legs||'#4a3a2a';
    A(6,20,1,2,lg);A(9,20,1,2,lg);A(5,22,2,2,'#3a2618');A(9,22,2,2,'#3a2618');
    P.haar=P.length;if(o.hs==='long'&&!back)A(4,9,8,8,hair,1);
    A(5,15,6,5,c,1);A(4,15,1,4,c);A(11,15,1,4,c);A(4,19,1,1,sk);A(11,19,1,1,sk);A(5,19,6,1,adj(c,.7));
    A(5,9,6,6,sk,1);
    if(back){if(o.hs!=='bald')A(4,8,8,6,hair,1)}
    else{if(o.hs!=='bald'){A(4,8,8,2,hair,1);A(6,8,2,1,hl);A(4,10,1,2,hair);A(11,10,1,2,hair)}A(6,11,1,2,'EYE');A(9,11,1,2,'EYE');A(7,13,2,1,adj(sk,.7));A(5,13,1,1,'#f0a0a0');A(10,13,1,1,'#f0a0a0')}
    P.kopf=P.length;return P;
  }
  const ar=o.a||{t:'tunic',c:'#777777'},hv=o.h,wv=o.w;
  const cape=o.rock?null:ar.cape||o.cape||(ar.gold?'#e0a92c':null);
  if(hv&&hv.t==='kapuze')A(3,2,10,10,hv.c,1);
  P.haar=P.length;
  if(o.hs==='long'&&!back)A(3,4,10,10,hair,1);
  if(cape&&!back)A(2,12,12,10,cape,1);
  const plate=ar.t==='platte',legC=plate?ar.c:(o.legs||'#4a3a2a'),boot=plate?adj(ar.c,.75):(o.boots||'#3a2618');
  const fr=o.fr||0,lu=fr===1?1:0,ru=fr===2?1:0;
  if(ar.t!=='robe'){A(5,18,2,3-lu,legC,1);A(9,18,2,3-ru,legC,1);A(6,18,1,1,adj(legC,.8));A(9,18,1,1,adj(legC,.8))}
  A(5,21-lu,2,1,boot);A(4,22-lu,3,2,boot,1);A(9,21-ru,2,1,boot);A(9,22-ru,3,2,boot,1);A(5,22-lu,1,1,adj(boot,1.45));A(10,22-ru,1,1,adj(boot,1.45));
  if(wv&&back)weapon(A,wv);
  armor(A,ar,o,back);
  if(back&&cape){A(3,11,10,11,cape,1);A(4,12,1,9,adj(cape,1.2));if(o.hero)A(3,21,10,1,'#e0a92c')}
  A(7,11,2,1,adj(sk,.8));
  if(o.scarf){const sc=o.scarf,sd=adj(sc,.7);A(5,11,6,2,sc,1);A(5,11,6,1,adj(sc,1.25));if(back){A(7,13,2,5+(fr?1:0),sc,1);A(9,13,1,4,sd)}else{A(10,13,2,3,sc,1);A(11,15,1,2,sd)}}
  if(o.seal&&!back)A(7,14,2,2,'SEAL');
  A(5,4,6,7,sk,1);A(4,7,1,2,sk);A(11,7,1,2,sk);
  const hs=o.hs||'short';
  if(back&&hv&&['helm','kapuze','mitra'].includes(hv.t)){A(4,6,8,5,hs==='bald'?sk:hair,1);if(hs==='long')A(3,6,10,8,hair,1)}
  else if(back){A(4,2,8,9,hs==='bald'?sk:hair,1);if(hs==='long')A(3,4,10,10,hair,1);if(hs!=='bald'){A(6,3,3,1,hl);A(7,6,1,3,hd)}if(hs==='spiky'){A(3,3,1,3,hair);A(12,3,1,3,hair);A(5,1,2,1,hair);A(8,0,2,2,hair);A(11,1,1,1,hair);A(8,0,1,1,hl);A(5,6,1,2,hd);A(10,5,1,3,hd);A(4,10,2,1,hair);A(10,10,2,1,hair)}if(hs==='long')A(5,3,1,9,hd)}
  else{
    if(o.eye==='blink'){A(6,8,1,1,'#3a2028');A(9,8,1,1,'#3a2028')}else{A(6,7,1,2,'EYE');A(9,7,1,2,'EYE')}A(7,9,2,1,adj(sk,.7));A(4,8,1,1,adj(sk,.8));A(11,8,1,1,adj(sk,.8));
    if(o.fem){A(5,9,1,1,'#f09a9a');A(10,9,1,1,'#f09a9a')}
    if(o.beard){A(5,9,6,2,o.beard,1);A(4,7,1,3,o.beard);A(11,7,1,3,o.beard);A(7,9,2,1,adj(o.beard,.55))}
    const cap=hv&&['helm','kapuze','mitra'].includes(hv.t);
    if(hs!=='bald'&&!cap){A(4,2,8,3,hair,1);A(6,3,2,1,hl);A(9,2,1,1,hl);A(5,4,1,1,hd)}
    if(!cap&&(hs==='short'||hs==='long')){A(4,5,1,2,hair);A(11,5,1,2,hair);A(5,5,3,1,hair);A(9,5,1,1,hair)}
    if(hs==='long'){A(3,5,1,8,hair,1);A(12,5,1,8,hair,1)}
    if(hs==='spiky'&&!cap){A(4,5,1,2,hair);A(11,5,1,2,hair);A(5,5,2,1,hair);A(8,5,2,1,hair);A(3,2,1,2,hair);A(5,1,2,1,hair);A(8,0,2,2,hair);A(11,1,1,2,hair);A(12,3,1,1,hair);A(8,0,1,1,hl);
      if(o.hero){A(7,5,1,2,hair);A(3,4,1,2,hair);A(12,4,1,2,hair);A(6,-1,1,2,hair);A(10,0,1,1,hair);A(5,1,1,1,hl)}}
    if(hs==='bald')A(5,4,6,1,adj(sk,1.15));
    if(!(hv&&hv.t==='helm'))A(6,6,1,1,hd),A(9,6,1,1,hd);
  }
  P.kopf=P.length;
  if(hv){const c=hv.c,d=adj(c,.68);
    if(hv.t==='kapuze'){if(back){A(4,2,8,9,c,1);A(5,3,1,7,adj(c,1.2));A(7,4,2,6,d);A(5,10,6,1,d)}else{A(4,2,8,3,c,1);A(4,5,1,5,c);A(11,5,1,5,c);A(5,5,6,1,d);A(5,2,3,1,adj(c,1.3));if(hs!=='bald')A(5,6,3,1,hair)}}
    if(hv.t==='reif'){A(4,4,8,1,c);A(7,4,2,1,'#6ad0ff')}
    if(hv.t==='krone'){A(4,3,8,2,c);A(4,1,1,2,c);A(7,1,2,2,c);A(11,1,1,2,c);A(7,3,2,1,'#c8342c')}
    if(hv.t==='helm'){const gw=hv.wings,hL=adj(c,1.3);
      if(hv.mond){A(4,-3,1,2,gw);A(5,-2,1,2,gw);A(6,-1,4,1,gw);A(10,-2,1,2,gw);A(11,-3,1,2,gw)}
      if(hv.geweih){const h=hv.geweih;A(3,0,2,1,h);A(2,-3,1,4,h);A(0,-2,2,1,h);A(3,-3,1,1,h);A(1,-4,1,1,h);A(11,0,2,1,h);A(13,-3,1,4,h);A(14,-2,2,1,h);A(12,-3,1,1,h);A(14,-4,1,1,h)}
      if(gw&&!hv.mond&&!hv.geweih){A(1,0,3,3,gw,1);A(2,3,2,2,adj(gw,.8));A(12,0,3,3,gw,1);A(12,3,2,2,adj(gw,.8));A(0,-1,2,1,adj(gw,1.25));A(14,-1,2,1,adj(gw,1.25))}
      A(5,0,6,1,c);A(4,1,8,5,c,1);A(3,5,10,1,gw||d);A(4,6,1,3,c);A(11,6,1,3,c);A(4,8,1,1,d);A(11,8,1,1,d);
      if(back){A(4,6,8,3,c,1);A(4,8,8,1,d)}else{A(7,6,2,2,c);A(7,7,2,1,d)}
      A(5,1,2,2,hL);A(5,1,1,1,'#ffffff');A(8,0,1,5,d);
      if(gw&&!back){A(7,2,2,2,gw);A(7,2,1,1,'#fff4c0')}
      for(const x of[5,10])A(x,5,1,1,gw?'#fff4c0':hL)}
    if(hv.t==='hut'){A(3,2,10,2,c,1);A(5,0,6,2,c,1);A(5,1,6,1,adj(c,.6))}
    if(hv.t==='mitra'){A(5,-1,6,4,c,1);A(7,-2,2,1,c);A(7,0,2,3,'#ffffff')}
    EHD(hv,'v',A,hv,back);
  }
  if(wv&&!back)weapon(A,wv);
  return P;
}
function sideWeapon(A,w){
  const wood='#6a4426',st='#b0b0b8';
  const diag=(x,y,n,c,th=2)=>{for(let i=0;i<n;i++)A(x-i,y-i,th,1,c)};
  switch(w.t){
    case 'schwert':A(3,15,1,2,wood);A(1,13,3,2,'#c8a040');diag(1,12,8,w.c);diag(2,12,7,adj(w.c,.75),1);break;
    case 'lang':A(3,15,1,3,wood);A(0,13,4,2,'#8a8c98');diag(1,12,11,w.c);diag(2,12,10,adj(w.c,.75),1);break;
    case 'sonne':A(3,15,1,3,'#7a4a20');A(0,12,4,3,'#e0a92c');diag(1,11,12,'#fff4c0');diag(2,11,11,'#f4d060',1);A(-10,0,1,1,'#ffffff');break;
    case 'klinge':{const ls=Math.round((w.L||12)*.72),g=w.g||'#c8a040',tw=(w.th||3)>=3?2:1;
      A(3,15,1,2,w.grip||wood);A(3,17,1,1,w.gem||g);A(w.gs==='wide'?0:1,13,w.gs==='wide'?5:3,2,g);
      for(let i=0;i<ls;i++){const o=w.cv?Math.round(w.cv*.6*(i/ls)**2):w.wave?((i>>1)%2):0;A(1-i+o,12-i,tw,1,w.c);A(1-i+o,12-i,1,1,adj(w.c,1.25));if(w.rune&&i%3===1&&tw>1)A(2-i+o,12-i,1,1,w.rune);if(w.dorn&&i%3===1)A((i%2?-i:1+tw-i)+o,12-i,1,1,w.dorn)}
      if(w.mond){A(-2,13,3,1,g);A(-3,10,1,3,g);A(3,11,1,3,g);A(1,9,2,1,g)}break}
    case 'stab':{A(2,3,1,21,w.c);const o=w.o,oD=adj(o,.7);
      switch(w.h){
        case 'mond':A(0,-1,1,4,o);A(1,-2,2,1,o);A(1,2,2,1,o);break;
        case 'kristall':A(1,-3,2,5,o);A(0,0,1,2,oD);A(3,-1,1,3,oD);A(1,-3,1,2,'#ffffff');break;
        case 'ring':A(0,-1,4,1,o);A(0,-1,1,4,o);A(3,-1,1,4,o);A(0,2,4,1,o);break;
        case 'bluete':A(1,0,3,3,o,1);A(2,1,1,1,'#ffe07a');A(0,2,1,1,'#5aa04a');break;
        case 'stern':A(2,-2,1,5,o);A(0,0,5,1,o);A(2,0,1,1,'#ffffff');break;
        case 'baum':A(0,-2,5,4,o,1);A(1,-3,3,1,adj(o,1.3));break;
        default:A(1,0,3,3,o,1);A(2,1,1,1,'#ffffff');if(w.wing){A(0,1,1,2,w.c);A(4,1,1,2,w.c)}
      }break}
    case 'beil':diag(2,14,6,wood,1);A(-5,6,3,4,w.c,1);A(-6,7,1,2,adj(w.c,1.3));break;
    case 'doppel':diag(2,14,8,wood,1);A(-9,4,3,6,w.c,1);A(-4,2,3,4,w.c,1);break;
    case 'kolben':diag(2,14,7,wood,1);A(-8,4,4,5,w.c,1);A(-7,3,2,1,w.c);break;
    case 'morgen':diag(2,14,7,wood,1);A(-8,3,5,5,w.c,1);A(-6,1,1,2,'#e0e2ea');A(-9,5,1,1,'#e0e2ea');A(-3,5,1,1,'#e0e2ea');break;
    case 'helle':diag(2,14,12,wood,1);diag(-10,2,3,'#c8ccd8',1);A(-13,4,3,5,w.c,1);break;
    case 'axt':diag(2,14,8,wood,1);if(w.big){A(-7,3,4,7,w.c,1);A(-8,4,1,5,adj(w.c,1.3))}else{A(-6,4,3,5,w.c,1);A(-7,5,1,3,adj(w.c,1.3))}break;
    case 'hammer':if(w.big){diag(2,14,10,'#4a2e18',1);A(-12,-1,9,7,w.c,1);A(-12,-1,9,1,adj(w.c,1.3))}else{diag(2,14,9,wood,1);A(-9,2,6,5,w.c,1);A(-9,2,6,1,adj(w.c,1.3));A(-7,7,2,1,'#c0a050')}break;
    case 'gabel':A(2,1,1,22,wood);A(1,-3,1,4,st);A(3,-3,1,4,st);A(2,-2,1,2,st);A(1,0,3,1,st);break;
    case 'speer':A(2,0,1,23,wood);A(2,-3,1,3,st);A(1,-1,3,1,st);A(1,2,3,1,'#2b49b8');break;
    case 'krumm':A(2,2,1,21,wood);A(0,1,3,1,wood);A(0,2,1,2,wood);break;
    case 'stock':A(2,16,1,7,wood);break;
    case 'korb':A(0,16,5,4,'#b08a4a',1);A(0,17,5,1,'#8a6a3a');A(1,15,3,1,'#5a9a4a');break;
  }
}
function sideBuild(o){if(HS0[o.hs])o={...o,hs:HS0[o.hs]};
  const P=[],A=(x,y,w,h,c,s)=>P.push([x,y,w,h,c,s]);
  const sk=o.skin,hair=o.hair,hd=adj(hair,.65),hl=adj(hair,1.35),skD=adj(sk,.8);
  if(o.child){
    const c=(o.a&&o.a.c)||'#888888',lg=o.legs||'#4a3a2a';
    A(8,20,2,2,adj(lg,.8));A(8,22,3,2,'#2a1a10');A(5,20,2,2,lg);A(4,22,3,2,'#3a2618');
    P.haar=P.length;if(o.hs==='long')A(8,8,4,8,hair,1);
    A(8,15,2,4,adj(c,.8));A(5,14,5,6,c,1);A(5,15,2,3,c);A(4,18,2,1,sk);
    A(5,8,6,6,sk,1);A(4,11,1,1,sk);A(6,10,1,2,'EYE');A(6,13,1,1,'#f0a0a0');A(9,11,1,1,skD);
    if(o.hs!=='bald'){A(5,7,6,2,hair,1);A(9,8,2,4,hair);A(5,9,2,1,hair);A(6,7,2,1,hl)}
    P.kopf=P.length;return P;
  }
  const ar=o.a||{t:'tunic',c:'#777777'},hv=o.h,wv=o.w,cape=o.rock?null:ar.cape||o.cape||(ar.gold?'#e0a92c':null);
  const plate=ar.t==='platte',legC=plate?ar.c:(o.legs||'#4a3a2a'),boot=plate?adj(ar.c,.75):(o.boots||'#3a2618');
  const c=ar.c||'#777777',d=adj(c,.68),l=adj(c,1.3);
  const armC=ar.t==='leder'||ar.bare?sk:c;
  if(hv&&hv.t==='kapuze')A(6,2,7,9,hv.c,1);
  P.haar=P.length;
  if(o.hs==='long')A(8,3,5,12,hair,1);
  if(cape)A(9,11,4,11,cape,1);
  if(ar.shield){A(8,12,5,8,ar.shield,1);A(9,13,3,6,adj(ar.shield,1.2));A(10,13,1,6,'#f4d060');A(9,15,3,1,'#f4d060')}
  const fr=o.fr||0,fL=adj(legC,.8),fB=adj(boot,.8);
  if(o.scarf){const sc=o.scarf;A(9,10,3,2,sc,1);A(11,11-(fr?1:0),2,2,adj(sc,.75));A(12,12,1,1,adj(sc,.75))}
  if(ar.t!=='robe'){
    if(fr===1){A(9,18,2,3,fL,1);A(10,20,2,2,fL);A(10,22,3,2,fB)}
    else if(fr===2){A(6,18,2,3,fL,1);A(5,20,2,2,fL);A(4,22,3,2,fB)}
    else{A(8,18,2,4,fL,1);A(8,22,3,2,fB)}
  }else A(fr===1?9:8,22,3,2,fB);
  A(8,12,2,5,adj(armC,.78));A(8,17,2,1,skD);
  if(ar.t!=='robe'){
    if(fr===1){A(4,18,2,3,legC,1);A(3,20,2,2,legC);A(2,22,3,2,boot,1);A(3,22,1,1,adj(boot,1.45))}
    else if(fr===2){A(7,18,2,3,legC,1);A(8,20,2,2,legC);A(8,22,3,2,boot,1);A(9,22,1,1,adj(boot,1.45))}
    else{A(5,18,2,4,legC,1);A(5,21,2,1,boot);A(4,22,3,2,boot,1);A(5,22,1,1,adj(boot,1.45))}
  }
  switch(ar.t){
    case 'robe':A(5,11,6,8,c,1);A(4,18,8,5,c,1);A(4,22,8,1,d);for(let x=4;x<12;x+=2)A(x,21,1,1,ar.trim||d);A(8,18,1,4,adj(c,.86));A(5,11,1,12,ar.trim||d);A(5,16,6,1,ar.sash||adj(ar.trim||c,.8));A(fr===2?6:fr===1?2:4,22,3,2,boot,1);break;
    case 'platte':A(5,11,6,7,c,1);A(5,12,2,4,l);A(5,15,6,1,adj(c,.78));A(5,18,4,2,adj(c,.85),1);A(6,10,4,3,c,1);A(6,12,4,1,ar.trim);A(5,17,6,1,ar.trim);A(7,10,1,1,'#ffffff');if(ar.gold){A(5,13,1,2,'#e0a92c')}break;
    case 'kette':A(5,11,6,7,c,1);for(let y=11;y<18;y+=2)for(let x=5+((y-1)/2)%2;x<11;x+=2)A(x,y,1,1,d);if(ar.tab){A(5,11,3,8,ar.tab,1);A(5,13,2,2,ar.trim||'#e0a92c')}A(5,17,6,1,'#5a3a1a');break;
    case 'leder':A(5,11,6,7,c,1);for(let i=0;i<5;i++)A(5+i,12+i,1,1,d);A(6,10,3,2,d,1);
      if(ar.studs)for(const[x,y]of[[6,13],[9,15],[7,16],[7,10]])A(x,y,1,1,'#e0e0ea');A(5,17,6,1,'#2c2018');break;
    case 'schuppe':A(5,11,6,7,c,1);for(let y=11;y<17;y+=2)for(let x=5+((y-1)/2)%2;x<11;x+=2)A(x,y+1,2,1,d);A(6,10,4,3,l,1);A(5,17,6,1,'#3a2a18');break;
    default:A(5,11,6,7,c,1);A(5,11,2,1,sk);A(5,17,6,1,o.belt||adj(c,.5));
  }
  A(6,10,2,1,skD);
  if(o.scarf){A(5,10,5,2,o.scarf,1);A(5,10,5,1,adj(o.scarf,1.25))}
  if(o.seal)A(5,13,1,2,'SEAL');
  A(5,3,6,7,sk,1);A(4,6,1,2,sk);A(5,9,2,1,sk);A(9,6,1,2,skD);A(5,4,1,4,adj(sk,1.08));
  if(o.eye==='blink')A(6,6,1,1,'#3a2028');else A(6,5,1,2,'EYE');A(5,4,2,1,hd);A(5,8,1,1,adj(sk,.7));
  if(o.fem)A(6,7,1,1,'#f09a9a');
  if(o.beard){A(5,7,5,3,o.beard,1);A(4,8,1,1,o.beard);A(5,8,1,1,adj(o.beard,.55))}
  const hs=o.hs||'short';
  const capS=hv&&['helm','kapuze','mitra'].includes(hv.t);
  if(hs==='bald'){if(!capS)A(6,3,3,1,adj(sk,1.15))}
  else if(capS){if(hs==='long')A(10,5,3,9,hair,1);if(hv.t==='kapuze')A(5,4,2,1,hair)}
  else{
    A(5,2,7,3,hair,1);A(9,3,3,5,hair,1);A(5,4,1,1,hair);A(7,2,2,1,hl);
    if(hs==='spiky'){A(11,1,2,2,hair);A(12,3,2,2,hair);A(8,0,2,2,hair);A(6,1,2,1,hair);A(4,3,2,1,hair);A(8,0,1,1,hl);
      if(o.hero){A(12+(fr?1:0),5,2,2,hair);A(4,4,1,2,hair);A(10,-1,1,2,hair);A(10,2,1,1,hl)}}
    if(hs==='long')A(10,4,3,10,hair,1);
  }
  P.kopf=P.length;
  if(hv){const hc=hv.c,hdk=adj(hc,.6);
    if(hv.t==='kapuze'){A(5,2,7,2,hc,1);A(9,3,3,8,hc,1);A(5,4,1,1,hdk)}
    if(hv.t==='reif'){A(5,4,7,1,hc);A(5,4,1,1,'#6ad0ff')}
    if(hv.t==='krone'){A(5,3,7,2,hc);A(5,1,1,2,hc);A(8,1,1,2,hc);A(11,1,1,2,hc)}
    if(hv.t==='helm'){const gw=hv.wings;
      if(hv.mond){A(5,-3,1,2,gw);A(6,-2,1,2,gw);A(7,-1,3,1,gw);A(10,-2,1,2,gw);A(11,-3,1,2,gw)}
      if(hv.geweih){const h=hv.geweih;A(9,-1,1,2,h);A(10,-3,1,3,h);A(11,-4,1,2,h);A(8,-3,2,1,h);A(12,-2,2,1,h);A(11,-1,1,1,h)}
      if(gw&&!hv.mond&&!hv.geweih){A(10,-1,2,4,gw,1);A(12,-2,2,3,gw,1);A(11,2,3,2,adj(gw,.8))}
      A(6,0,5,1,hc);A(5,1,7,4,hc,1);A(9,5,3,5,hc,1);A(9,9,3,1,hdk);A(4,4,8,1,gw||hdk);A(4,5,1,2,hc);A(8,5,1,3,hc);
      A(6,1,2,1,adj(hc,1.3));A(5,2,1,2,adj(hc,1.3));A(10,1,1,3,hdk);if(gw){A(6,2,2,2,gw);A(6,2,1,1,'#fff4c0')}}
    if(hv.t==='hut'){A(3,2,10,1,hc,1);A(5,0,6,2,hc,1);A(5,1,6,1,adj(hc,.6))}
    if(hv.t==='mitra'){A(5,-1,6,4,hc,1);A(7,-2,2,1,hc);A(7,0,2,3,'#ffffff')}
    EHD(hv,'q',A,hv);
  }
  ERD(ar,'q',A,ar);
  if(ar.t==='robe'){A(3,12,3,4,c,1);A(2,15,3,2,c,1);A(2,16,2,1,ar.trim||d);A(1,15,2,2,sk)}
  else if(!wv&&fr){const b=fr===1;A(b?6:4,12,2,3,armC,1);A(b?7:2,14,b?2:3,2,armC,1);A(b?8:1,14,2,2,plate?d:sk)}
  else{A(5,12,2,3,armC,1);A(3,14,3,2,armC,1);A(2,14,2,2,plate?d:sk);if(o.hero)A(4,14,1,2,'#e0a92c')}
  if(wv)sideWeapon(A,wv);
  return P;
}
const SH=['#170823','#26103b','#381753','#4b206b'],shC={};
function shade(c){if(shC[c])return shC[c];const n=parseInt(c.slice(1),16),l=((n>>16)*.3+((n>>8)&255)*.59+(n&255)*.11)/255;return shC[c]=SH[Math.min(3,Math.floor(l*4.2))]}
function hdWeapon(A,w){
  const wood='#6a4426',st='#b8bcc8';
  const diag=(x,y,n,c,th=2)=>{for(let i=0;i<n;i++)A(x-i,y-i,th,1,c)};
  switch(w.t){
    case 'schwert':A(4,20,2,3,wood);A(6,22,1,1,'#c8a040');A(0,16,5,2,'#c8a040',1);diag(1,15,11,w.c,3);diag(3,15,10,adj(w.c,.7),1);diag(1,15,11,'#ffffff',1);break;
    case 'lang':A(4,20,2,3,wood);A(6,22,1,1,'#8a8c98');A(-1,16,6,2,'#8a8c98',1);diag(1,15,15,w.c,3);diag(3,15,14,adj(w.c,.7),1);diag(1,15,15,'#ffffff',1);break;
    case 'sonne':A(4,20,2,3,'#7a4a20');A(6,22,1,1,'#e0a92c');A(-1,15,7,3,'#e0a92c',1);A(1,14,3,1,'#f4d060');diag(1,14,16,'#fff4c0',3);diag(3,14,15,'#f4d060',1);diag(1,14,16,'#ffffff',1);break;
    case 'klinge':{const L=w.L||12,th=w.th||3,c=w.c,dk=adj(c,.68),ed=w.edge||'#ffffff',g=w.g||'#c8a040',gr=w.grip||wood,gs=w.gs||'cross';
      A(4,20,2,3,gr);A(4,21,2,1,adj(gr,1.35));A(6,22,1,1,w.gem||g);
      if(gs==='cross')A(0,16,5,2,g,1);
      if(gs==='wide'){A(-1,16,7,2,g,1);A(-2,15,2,2,g);A(5,17,2,2,g);A(1,16,2,1,adj(g,1.3))}
      if(gs==='ring'){A(0,16,5,2,g,1);A(5,18,2,1,g);A(6,19,1,3,g);A(4,22,3,1,g)}
      if(gs==='sun'){A(-1,15,7,3,g,1);A(1,14,3,1,adj(g,1.3));A(-2,16,1,1,g);A(6,16,1,1,g);A(2,13,1,1,adj(g,1.3))}
      if(w.gem)A(2,16,1,1,w.gem);
      for(let i=0;i<L;i++){const o=w.cv?Math.round(w.cv*(i/L)**2):w.wave?((i>>1)%2):0,x=1-i+o,y=15-i,t2=i>L-3?Math.max(1,th-(i-(L-3))):th;
        A(x,y,t2,1,c);A(x,y,1,1,ed);if(t2>2)A(x+t2-1,y,1,1,dk);if(w.rune&&i%3===1&&i<L-2&&t2>2)A(x+1,y,1,1,w.rune);
        if(w.dorn&&i%4===2&&i<L-2){A(x-1,y,1,1,w.dorn);A(x-1,y-1,1,1,w.dorn);A(x+t2,y+1,1,1,w.dorn);A(x+t2+1,y+1,1,1,w.dorn)}}
      // Sichelmond um die Parierstange, offen zur Klinge
      if(w.mond){const m=w.mond,hl=adj(m,1.35);for(const[x,y]of[[-6,12],[-6,13],[-5,14],[-5,15],[-4,16],[-3,17],[-2,17],[-1,17],[2,15],[3,14],[3,13],[3,12],[2,11],[2,10],[1,9],[0,8]])A(x,y,2,1,m);for(const[x,y]of[[-6,12],[-6,13],[-5,14],[2,10],[1,9],[0,8]])A(x,y,1,1,hl)}
      // Blätter und Ranke am Griff
      if(w.dorn){A(-3,14,3,2,'#5a9a3a');A(-3,14,1,1,'#a8e07a');A(4,18,3,2,'#4a8a3a');A(6,19,1,1,'#a8e07a');A(4,20,1,1,'#5a9a3a');A(5,21,1,1,'#5a9a3a')}
      break}
    case 'stab':{A(3,1,2,31,w.c,1);A(3,12,2,1,adj(w.c,.6));A(3,13,2,1,adj(w.c,1.3));const o=w.o,oL=adj(o,1.3),oD=adj(o,.7);
      switch(w.h){
        case 'mond':A(0,-7,2,6,o,1);A(1,-8,4,1,o);A(1,-1,4,1,o);A(0,-6,1,4,oL);A(3,-5,2,2,oL);A(3,-5,1,1,'#ffffff');A(3,0,2,1,adj(w.c,.7));break;
        case 'kristall':A(0,-5,2,5,oD,1);A(4,-6,2,6,oD,1);A(2,-9,2,9,o,1);A(2,-9,1,4,'#ffffff');A(4,-6,1,2,oL);A(1,0,4,1,adj(w.c,.7));break;
        case 'ring':A(0,-7,7,1,o);A(0,-7,1,7,o);A(6,-7,1,7,o);A(0,-1,7,1,o);A(1,-7,2,1,oL);A(-1,-1,1,3,oD);A(7,-1,1,3,oD);A(-1,2,1,1,o);A(7,2,1,1,o);A(3,-6,1,5,o);A(3,-4,1,1,'#ffffff');break;
        case 'bluete':A(0,-2,2,2,'#5aa04a');A(5,-1,2,2,'#4a8a3a');A(2,-5,3,3,o,1);A(1,-4,1,1,o);A(5,-4,1,1,o);A(3,-6,1,1,o);A(3,-2,1,1,o);A(3,-4,1,1,'#ffe07a');break;
        case 'stern':A(3,-10,1,10,o);A(-1,-5,9,1,o);A(2,-6,3,3,o,1);A(1,-7,1,1,o);A(5,-7,1,1,o);A(1,-3,1,1,o);A(5,-3,1,1,o);A(3,-5,1,1,'#ffffff');A(3,-10,1,2,'#ffffff');break;
        case 'baum':A(2,-3,3,4,w.c);A(0,-4,2,1,w.c);A(5,-4,2,1,w.c);A(-1,-8,5,4,o,1);A(3,-9,5,5,o,1);A(1,-10,4,3,oL,1);A(0,-6,1,1,'#ffe07a');A(5,-7,1,1,'#ff9ac0');A(2,-9,1,1,'#ffffff');break;
        default:A(1,-3,5,5,o,1);A(2,-2,2,2,'#ffffff');if(w.wing){A(0,-1,1,3,w.c);A(6,-1,1,3,w.c)}
      }break}
    case 'beil':diag(4,20,9,wood,2);A(-8,6,4,6,w.c,1);A(-9,7,1,4,adj(w.c,1.35));A(-4,8,2,2,w.c);break;
    case 'doppel':diag(4,20,12,wood,2);A(-13,3,5,10,w.c,1);A(-14,4,1,8,adj(w.c,1.35));A(-5,1,4,8,w.c,1);A(-2,2,1,6,adj(w.c,1.35));A(-8,6,3,3,'#c0a050');A(-7,6,1,1,'#fff4c0');break;
    case 'kolben':diag(4,20,11,wood,2);A(-11,4,6,7,w.c,1);A(-12,5,1,5,adj(w.c,.75));A(-5,5,1,5,adj(w.c,.75));A(-9,3,2,1,w.c);A(-9,11,2,1,w.c);A(-10,5,2,2,adj(w.c,1.35));A(-6,10,2,1,'#c0a050');break;
    case 'morgen':diag(4,20,11,wood,2);A(-12,3,7,7,w.c,1);A(-11,4,2,2,adj(w.c,1.35));for(const[x,y]of[[-9,1],[-9,10],[-14,6],[-5,6],[-13,2],[-5,2],[-13,10],[-5,10],[-9,0]])A(x,y,1,1,'#e0e2ea');A(-6,10,2,1,'#c0a050');break;
    case 'helle':diag(4,20,18,wood,2);diag(-14,2,5,st,2);A(-19,-3,1,1,'#ffffff');A(-19,3,4,8,w.c,1);A(-20,4,1,6,adj(w.c,1.35));A(-11,-1,2,3,w.c);A(-13,5,3,1,'#2b49b8');break;
    case 'axt':diag(4,20,12,wood,2);if(w.big){A(-12,2,6,12,w.c,1);A(-13,3,1,10,adj(w.c,1.35));A(-6,5,2,5,w.c)}else{A(-11,4,5,9,w.c,1);A(-12,5,1,7,adj(w.c,1.35));A(-6,7,2,3,w.c)}break;
    case 'hammer':if(w.big){diag(4,20,15,'#4a2e18',2);A(-19,-4,14,10,w.c,1);A(-19,-4,14,1,adj(w.c,1.35));A(-19,-3,1,8,adj(w.c,1.2));A(-14,6,5,1,'#c0a050');A(-13,0,3,2,'#c0a050')}
      else{diag(4,20,13,wood,2);A(-14,1,10,7,w.c,1);A(-14,1,10,1,adj(w.c,1.35));A(-11,8,3,1,'#c0a050')}break;
    case 'gabel':A(3,0,2,32,wood);A(1,-5,1,6,st);A(5,-5,1,6,st);A(3,-4,2,4,st);A(1,0,5,1,st);break;
    case 'speer':A(3,-1,2,33,wood);A(3,-6,2,5,st);A(2,-3,4,1,st);A(2,3,4,1,'#2b49b8');break;
    case 'krumm':A(3,2,2,30,wood);A(0,0,5,2,wood);A(0,2,2,3,wood);break;
    case 'stock':A(3,20,2,12,wood);break;
    case 'korb':A(0,21,7,6,'#b08a4a',1);A(0,23,7,1,'#8a6a3a');A(1,20,5,1,'#5a9a4a');A(2,19,3,1,'#8a6a3a');break;
  }
}
// Posen: Handposition, Waffenwinkel (Grad, absolut), Oberkörper-Versatz
const POSE={run:{h:[4,19],a:-112,dx:-1},wind:{h:[14,10],a:-38,dx:1},strike:{h:[1,19],a:165,dx:-2},cast:{h:[3,12],a:-100,dx:-1},
  victory:{h:[4,6],a:-90},guard:{h:[5,16],a:-90},hurt:{h:[7,21],a:-168,dx:2},kneel:{h:[3,24],a:132,dy:4}};
const LEGS={idle:[[14,24,15,27,15],[9,24,7,27,5]],run0:[[14,24,16,27,17],[9,24,6,27,3]],run1:[[13,24,12,27,11],[10,24,11,27,10]],
  strike:[[14,24,16,27,17],[8,24,5,27,2]],wind:[[14,24,15,27,15],[10,24,9,27,7]]};
function rotWeapon(W,deg,H){
  const m=new Map();for(const[x,y,w,h,c]of W)for(let i=0;i<w;i++)for(let j=0;j<h;j++)m.set((x+i)+','+(y+j),c);
  const th=deg*Math.PI/180,co=Math.cos(th),si=Math.sin(th),cx=3.5,cy=19.5,hx=H[0]+.5,hy=H[1]+.5;
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for(const k of m.keys()){const[x,y]=k.split(',').map(Number);for(const[ax,ay]of[[x,y],[x+1,y],[x,y+1],[x+1,y+1]]){
    const rx=hx+(ax-cx)*co-(ay-cy)*si,ry=hy+(ax-cx)*si+(ay-cy)*co;x0=Math.min(x0,rx);y0=Math.min(y0,ry);x1=Math.max(x1,rx);y1=Math.max(y1,ry)}}
  const out=[];
  for(let ty=Math.floor(y0);ty<Math.ceil(y1);ty++)for(let tx=Math.floor(x0);tx<Math.ceil(x1);tx++){
    const px=tx+.5-hx,py=ty+.5-hy,sx=Math.floor(cx+px*co+py*si),sy=Math.floor(cy-px*si+py*co),c=m.get(sx+','+sy);
    if(c)out.push([tx,ty,1,1,c,0]);
  }
  return out;
}
// Chibi: Kopf (Gesicht, Haare, Helm) um den Hals herum vergrößern, Pixel für Pixel
const HEADK=1.25;
function headScale(L,pv){
  const m=new Map();
  for(const[x,y,w,h,c,s]of L)for(let i=0;i<w;i++)for(let j=0;j<h;j++){let col=c;if(s&&c[0]==='#'&&w>1&&h>1){if(i===0)col=adj(c,1.16);else if(j===0)col=adj(c,1.1)}m.set(x+i+','+(y+j),col)}
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const k of m.keys()){const[x,y]=k.split(',').map(Number);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}
  const T=v=>Math.floor(pv[0]+(v-pv[0])*HEADK),U=v=>Math.floor(pv[1]+(v-pv[1])*HEADK),out=[];
  for(let ty=U(y0);ty<=U(y1+1);ty++)for(let tx=T(x0);tx<=T(x1+1);tx++){
    const sx=Math.floor(pv[0]+(tx+.5-pv[0])/HEADK),sy=Math.floor(pv[1]+(ty+.5-pv[1])/HEADK),c=m.get(sx+','+sy);if(c)out.push([tx,ty,1,1,c,0])}
  return out;
}
const HDC=new Map();
function hdBuild(o){
  const key=JSON.stringify(o);let r=HDC.get(key);if(r)return r;
  r=hdMake(o);if(HDC.size>600)HDC.clear();HDC.set(key,r);return r;
}
function hdEyes(A,x,y,st,sk,pid){
  const K='#2a1424';
  if(st==='blink'||st==='closed'){A(x,y+2,2,1,K);return}
  if(st==='hurt'){A(x,y+1,2,1,K);A(x+1,y,1,1,K);A(x+1,y+2,1,1,K);return}
  if(st==='happy'){A(x,y+2,1,1,K);A(x+1,y+1,1,1,K);A(x+2,y+2,1,1,K);return}
  if(!pid){A(x,y,2,3,'EYE');A(x,y,1,1,'HL');return}
  if(pid==='brann'){if(st==='focus'){A(x,y+1,3,1,K);A(x,y+2,2,1,'IRI');return}A(x,y,3,1,K);A(x,y+1,1,1,'HL');A(x+1,y+1,1,1,'IRI');A(x,y+2,2,1,adj(sk,.75));return}
  if(st==='focus'){A(x,y+1,2,1,K);A(x,y+2,1,1,'IRI');A(x+1,y+2,1,1,'EYE');if(pid!=='kael')A(x+2,y+1,1,1,K);return}
  A(x,y,2,1,K);A(x,y+1,1,1,'HL');A(x+1,y+1,1,1,'IRI');A(x,y+2,1,1,'IRI');A(x+1,y+2,1,1,'EYE');
  if(pid==='kaela'||pid==='lyra')A(x+2,y,1,1,K);
  if(pid==='lyra')A(x+2,y-1,1,1,K);
}
// Echte Monster (sehen mit und ohne Siegel gleich aus)
function monMake(o,P,pose,fr,sw){
  let ox=0,oy=0;const A=(x,y,w,h,c,s)=>P.push([x+ox,y+oy,w,h,c,s]);
  const b=o.body,d=o.dark,l=adj(b,1.3),st=pose==='strike',hu=o.eye==='hurt'||pose==='hurt',bl=o.eye==='blink';
  if(o.mon==='schleim'){const q=sw?1:0;if(st)ox=2;
    A(7,17+q,10,2,b);A(5,19+q,14,2,b);A(3,21+q,18,4,b,1);A(2,25,20,4,b,1);A(3,29,18,2,d);
    A(6,19+q,3,2,l);A(4,22+q,2,2,l);A(8,25,2,2,l);A(11,27,1,1,l);A(6,27,1,1,l);
    if(hu){A(13,22+q,3,1,'#1a1a1a');A(17,22+q,3,1,'#1a1a1a')}else if(bl){A(13,23+q,3,1,'#1a1a1a');A(17,23+q,3,1,'#1a1a1a')}
    else{A(13,21+q,3,3,'#ffffff');A(17,21+q,3,3,'#ffffff');A(14,22+q,2,2,'#1a1a1a');A(18,22+q,2,2,'#1a1a1a')}
    A(15,26,4,1,d);if(st){A(15,26,5,2,'#3a1a1a')}return P}
  if(o.mon==='spinne'){const lg=adj(d,1.2),red='#d03030';
    for(let i=0;i<4;i++){const kx=2+i*4+(fr&&i%2?1:0);A(kx,13,2,1,lg);A(kx+2,14,1,6,lg);A(kx,14,1,9,lg);A(kx-1,23,1,8,lg);A(kx-2,30,2,1,lg)}
    if(st)ox=2;
    A(2,16,10,9,b,1);A(3,15,8,1,b);A(4,25,6,1,b);A(5,18,4,1,red);A(6,20,2,3,red);A(4,17,2,1,l);
    A(12,18,7,6,b,1);A(13,17,5,1,b);A(19,21,1,4,'#e8e0d0');A(17,22,1,3,'#e8e0d0');
    if(!bl){A(15,19,1,1,'#ff3030');A(17,19,1,1,'#ff3030');A(16,20,1,1,'#ff6060');A(18,20,1,1,'#ff6060')}return P}
  if(o.mon==='flatter'){const q=sw?-2:0,m='#6a4a7a',up=fr===1;if(st)ox=2;
    if(up){A(1,3+q,3,2,d);A(3,5+q,4,2,m);A(5,7+q,5,4,m);A(2,5+q,2,3,m);A(4,8+q,2,3,m)}
    else{A(0,17+q,4,2,d);A(2,15+q,7,3,m);A(1,19+q,3,2,m);A(5,18+q,4,2,m)}
    A(9,12+q,7,9,b,1);A(15,9+q,6,6,b,1);A(16,6+q,2,3,b);A(19,6+q,2,3,b);A(10,14+q,3,4,l);
    if(!bl&&!hu){A(17,11+q,1,1,'#ff4040');A(19,11+q,1,1,'#ff4040')}else{A(17,11+q,3,1,'#1a1a1a')}
    A(18,14+q,1,2,'#ffffff');A(20,14+q,1,2,'#ffffff');A(11,21+q,1,2,d);A(13,21+q,1,2,d);return P}
  if(o.mon==='krabbe'){
    for(let i=0;i<3;i++){const x=4+i*4+(fr&&i!==1?1:0);A(x,26,1,3,d);A(x-1,29,1,2,d)}
    A(3,20,16,6,b,1);A(5,18,12,2,b);A(2,24,18,2,b);A(7,20,2,1,l);A(12,19,3,1,l);A(6,23,10,1,d);
    A(15,14,1,4,d);A(18,14,1,4,d);
    if(!bl){A(14,12,3,3,'#1a1a1a');A(17,12,3,3,'#1a1a1a');A(14,12,1,1,'#ffffff');A(17,12,1,1,'#ffffff')}else{A(14,13,3,1,'#1a1a1a');A(17,13,3,1,'#1a1a1a')}
    A(0,19,3,4,b,1);A(17,20,3,2,b);
    if(st){oy=-4;ox=1;A(20,11,4,4,b,1);A(20,17,4,4,b,1);A(22,15,2,2,'#3a1a1a')}else{A(20,14,4,7,b,1);A(21,17,3,1,d)}
    return P}
  if(o.mon==='golem'){const q=sw?1:0,gl=o.moss?'#ffd040':'#7af0ff';if(st){ox=2;oy=-1}
    A(6,25,4,6,d,1);A(14,25,4,6,d,1);A(4,13,16,13,b,1);A(5,12,14,1,l);A(9,6+q,8,7,b,1);A(8,16,1,5,d);A(15,19,3,1,d);A(11,22,1,3,d);
    A(1,14,4,10,b,1);A(19,14+(st?-4:0),4,10,b,1);A(0,23,5,4,d,1);A(19,23+(st?-4:0),5,4,d,1);
    if(o.moss){A(4,12,6,2,'#4a7a3a');A(10,5+q,5,1,'#4a7a3a');A(17,15,2,3,'#4a7a3a')}
    if(!bl){A(12,9+q,2,1,gl);A(15,9+q,2,1,gl)}else A(12,9+q,5,1,'#2a2a2a');return P}
  if(o.mon==='skelett'){const q=sw?1:0,bo=b,bd=d;if(st)ox=2;
    A(11,23,2,8,bo);A(16,23,2,8,bo);A(10,30,3,1,bd);A(15,30,3,1,bd);A(11,21,7,2,bo,1);A(14,12,2,9,bd);
    for(let i=0;i<3;i++)A(11,13+i*2+q,8,1,bo);A(9,13,2,8,bo);A(19,13+(st?-3:0),2,7,bo);
    A(18,7+(st?-3:0),1,15,'#9aa0a8');A(17,18+(st?-3:0),3,1,'#5a4a3a');
    A(12,3+q,7,6,bo,1);A(13,9+q,5,2,bo);A(14,10+q,1,1,bd);A(16,10+q,1,1,bd);
    A(14,5+q,2,2,'#1a1a1a');A(17,5+q,1,2,'#1a1a1a');if(!bl){A(14,5+q,1,1,'#ff4040');A(17,5+q,1,1,'#ff4040')}return P}
  if(o.mon==='schrat'){const lv='#4a7a3a',lv2='#5a9a4a',q=sw?1:0;if(st)ox=1;
    A(4,29,4,2,d);A(16,29,5,2,d);A(9,29,6,2,d);A(7,10,11,20,b,1);A(9,12,1,14,d);A(14,14,1,12,d);
    A(3,5+q,3,8,d);A(18,4+(st?-2:0),3,9,d);A(1,1+q,7,5,lv,1);A(16,0+q,8,5,lv,1);A(8,3,9,6,lv,1);A(10,4,4,2,lv2);A(2,2+q,3,2,lv2);
    if(!bl&&!hu){A(10,15,2,2,'#ffe060');A(14,15,2,2,'#ffe060')}else{A(10,16,2,1,'#1a1008');A(14,16,2,1,'#1a1008')}
    A(11,20,4,2,'#1a1008');if(st)A(11,20,4,3,'#1a1008');return P}
  // Harpyie: schöne Frau mit Flügeln statt Armen, langem wehendem Haar, Federmieder und Raubvogelbeinen
  if(o.mon==='harpyie'){const q=sw?-1:0,up=fr===1,t=fr?1:0,ca=pose==='cast',
      hr=o.hair||'#a8283a',hs=adj(hr,.7),hh=adj(hr,1.45),sk='#f4d2bc',skd='#dcae98',
      wg=b,wd=d,wl=adj(b,1.35),wt=o.tip||'#f6e4ee',fb=o.bod||'#4a1840',fl=adj(fb,1.6),go='#e8b838',lg='#d8a838',lgd='#8a6420',ir=o.iris||'#e8a020';
    if(st)ox=2;
    // hinterer Flügel
    const W=up||ca?[[0,0,7],[1,-1,9],[2,0,10],[3,1,11],[4,2,11],[5,4,10],[6,5,10],[7,7,8],[8,8,7],[9,9,6],[10,10,5],[11,11,3]]
      :[[0,14,6],[1,12,9],[2,11,11],[3,10,12],[4,10,11],[5,10,10],[6,10,9],[7,11,8],[8,11,6],[9,12,4],[10,12,3]];
    W.forEach(([x,y,h],i)=>{const c=i%3===2?wd:i%2?wg:wl;A(x,y+q,1,h,c);if(up||ca)A(x,y+q,1,2,wt);else A(x,y+q+h-2,1,2,wt)});
    A(4,(up||ca?5:13)+q,6,1,wd);
    // Haar hinten, lang und wehend
    A(10,3+q,5,4,hr,1);A(9,6+q,5,8,hr,1);A(8-t,12+q,4,5,hr,1);A(7-t,16+q,3,3,hs);A(10,13+q,2,6,hs);A(6-t,18+q,2,2,hs);
    A(10,7+q,1,6,hh);A(8-t,14+q,1,3,hh);
    // vorderer Flügel (Arm) hängt hinter dem Körper; im Angriff nach vorn gerissen, beim Zauber erhoben
    if(st){A(17,11,4,3,wg,1);A(20,9,4,3,wl,1);A(23,8,2,2,wt);A(21,12,3,1,wd)}
    else if(ca){A(17,11+q,3,3,wg,1);A(19,6+q,3,6,wl,1);A(20,3+q,2,4,wg);A(21,2+q,1,2,wt);A(22,6+q,1,3,wt)}
    else{A(11,12+q,4,5,wg,1);A(10,16+q,4,5,wl);A(10,20+q,3,3,wg);A(10,22+q,3,1,wt);A(12,17+q,1,4,wd)}
    // Beine: gefiederte Schenkel, dann schlanke Vogelläufe mit Krallen
    const lx=st?3:0;
    A(14+lx,24,2,5,lg);A(17+lx,24,2,5,lg);A(15+lx,24,1,4,lgd);A(18+lx,24,1,4,lgd);
    A(13+lx,29,3,1,lgd);A(16+lx,29,4,1,lgd);A(13+lx,30,1,1,'#f0f0f0');A(15+lx,30,1,1,'#f0f0f0');A(16+lx,30,1,1,'#f0f0f0');A(19+lx,30,1,1,'#f0f0f0');
    // Federrock in Flügelfarbe mit hellen Spitzen
    A(12,20+q,8,3,wg,1);[[12,3],[14,4],[16,3],[18,4]].forEach(([x,h],i)=>{A(x,22+q,2,h,i%2?wd:wl);A(x,21+q+h,2,1,wt)});A(12,20+q,8,1,go);
    // schmale Taille
    A(14,17+q,4,3,sk,1);A(15,18+q,1,1,skd);
    // Federmieder mit goldenem Rand
    A(13,12+q,5,5,fb,1);A(17,13+q,2,3,fb,1);A(18,14+q,1,1,fl);A(14,13+q,2,1,fl);A(13,16+q,6,1,go);A(17,12+q,1,1,go);A(13,12+q,1,1,go);
    A(14,11+q,3,1,sk);A(15,12+q,1,1,'#c02a4a');
    // Kopf: feines Gesicht, große Augen mit langen Wimpern, rote Lippen
    A(15,10+q,2,2,sk);A(14,4+q,6,7,sk,1);A(19,6+q,1,3,sk);A(15,10+q,4,1,skd);
    A(13,2+q,7,3,hr,1);A(13,4+q,2,6,hr);A(19,3+q,1,2,hr);A(15,3+q,3,1,hh);A(18,4+q,1,1,hs);
    A(13,3+q,1,1,go);A(12,2+q,1,1,wt);A(11,1+q,1,1,wl);
    if(hu||bl)A(17,7+q,2,1,'#5a2030');else{A(17,6+q,2,2,'#1a0c14');A(18,6+q,1,1,ir);A(17,6+q,1,1,'#ffffff');A(16,5+q,3,1,'#1a0c14');A(16,6+q,1,1,'#1a0c14')}
    A(17,5+q-(bl||hu?0:1),2,0,'#000');A(17,4+q,2,1,hs);
    A(17,9+q,1,1,'#f0a0a8');A(19,8+q,1,1,skd);
    if(ca||st){A(18,9+q,2,1,'#c0183c');A(18,10+q,1,1,'#5a0a1a')}else{A(18,9+q,2,1,'#d0204a');A(19,9+q,1,1,'#f06a80')}
    return P}
  if(o.mon==='kroete'){const q=sw?1:0;if(st){ox=2}
    A(2,26,5,5,d,1);A(15,27,5,4,d,1);A(3,19-q,18,10+q,b,1);A(5,17-q,14,2,b);A(15,15-q,8,8,b,1);A(6,25,12,4,l);
    A(15,12-q,3,4,b);A(20,12-q,3,4,b);if(!bl){A(16,13-q,1,2,'#ffd020');A(21,13-q,1,2,'#ffd020')}else{A(15,14-q,3,1,d);A(20,14-q,3,1,d)}
    A(6,20,1,1,d);A(9,22,1,1,d);A(12,19,1,1,d);A(17,21,6,1,d);if(st){A(22,20,2,1,'#ff6a8a');A(24,19,0,0,'#ff6a8a');P.push([24+ox,20,6,1,'#ff6a8a'])}return P}
  if(o.mon==='wyrm'){const m=adj(d,1.15),be='#c8b890',q=sw?1:0;
    A(6,8+q,6,10,m);A(4,10+q,2,6,m);A(8,6+q,3,2,m);
    A(0,22,3,2,b);A(2,20,3,3,b);A(4,18,11,8,b,1);A(6,23,8,3,be);A(5,26,3,5,d);A(12,26,3,5,d);A(5,30,4,1,'#e8e0d0');A(12,30,4,1,'#e8e0d0');
    if(st){ox=2;oy=1}
    A(13,12,4,8,b,1);A(15,8,8,6,b,1);A(21,10,3,4,b);A(15,5,2,3,adj(b,1.4));A(17,6,1,2,adj(b,1.4));
    if(!bl){A(19,9,2,2,'#ffb020')}else A(19,10,2,1,'#1a1a1a');
    A(21,13,1,1,'#ffffff');A(23,13,1,1,'#ffffff');if(st){A(20,13,4,2,'#5a1a1a');A(24,12,1,1,'#ff8a40')}return P}
  // Echte Schatten der Nacht: Rauchgestalt ohne Gesicht, kalte helle Augen
  if(o.mon==='schatten'){const q=sw?1:0,m='#3e2e66',rim='#5a4a90',ey=bl||hu?'#0c0816':'#d8f4ff',bg=o.big?1:0,ca=pose==='cast';if(st)ox=2;
    for(let i=0;i<5;i++)A(5+i*3,25+((i+fr)%2)+q,2,3+((i+(sw?1:0))%2)*2,i%2?d:m);
    A(6,18+q,14,7,b,1);A(8,11+q,11,8,b,1);A(7,13+q,1,6,rim);
    A(10,4+q,8,8,b,1);A(9,6+q,1,4,b);A(11,3+q,5,1,b);A(12,2+q,3,1,d);A(10,4+q,1,3,rim);
    A(13,6+q,5,4,'#05030a');A(14,7+q,1,1+bg,ey);A(16,7+q,1,1+bg,ey);if(ca){A(13,6+q,1,1,'#ffffff');A(17,6+q,1,1,'#ffffff')}
    if(bg){A(9,1+q,1,3,d);A(17,1+q,1,3,d);A(8,0+q,1,1,d);A(18,0+q,1,1,d)}
    A(5,12+q,3,8,d);A(4,19+q,1,2,m);
    if(st){A(17,11,8,3,b,1);A(25,10,2,1,'#d8f4ff');A(25,12,3,1,'#d8f4ff');A(25,14,2,1,'#d8f4ff')}
    else{A(17,12+q,3,8,b,1);A(17,20+q,1,2,m);A(19,20+q,1,2,m)}
    A(12+(fr?1:0),0+q,1,2,m);A(16-(fr?1:0),-1+q,1,2,m);return P}
  // Schattenreiter: Reiter mit Hörnerhelm und Lanze auf einem Schattenpferd
  if(o.mon==='reiter'){const q=sw?1:0,m='#3e2e66',rim='#5a4a90',ey=bl?d:'#d8f4ff',ln='#6a6a84';if(st)ox=3;
    A(-3,17+q,3,2,d);A(-5,19+q,3,3,m);A(-6,22+q,2,2,d);
    if(fr){A(3,24,2,6,d);A(7,24,2,5,d);A(16,24,2,6,d);A(20,23,2,5,d)}else{A(2,24,2,5,d);A(8,24,2,6,d);A(15,24,2,5,d);A(21,24,2,6,d)}
    A(1,30,5,1,m);A(14,30,5,1,m);
    A(0,16,23,9,b,1);A(1,16,1,8,rim);A(4,23,15,1,d);
    A(18,9,5,9,b,1);A(21,7,6,4,b,1);A(25,9,3,3,b);A(22,5,1,2,d);A(24,5,1,2,d);A(24,8,1,1,ey);A(27,11,1,1,'#05030a');
    A(16,8+(fr?1:0),2,7,m);A(15,10,1,3,m);
    A(1,5+q,6,10,m);A(0,14+q,2,2,m);A(3,15+q,2,2,d);
    A(8,6+q,7,10,b,1);A(8,6+q,1,9,rim);A(10,15,5,5,d);
    A(8,-1+q,7,7,b,1);A(7,-3+q,1,3,d);A(15,-3+q,1,3,d);A(6,-4+q,1,1,d);A(16,-4+q,1,1,d);A(10,2+q,5,1,ey);
    if(st){A(12,9,22,2,ln);A(34,8,3,4,'#d8f4ff');A(14,9,3,3,b)}
    else{A(16,-8+q,1,24,ln);A(15,-11+q,3,3,'#d8f4ff');A(14,8+q,3,4,b)}
    return P}
  if(o.mon==='sturmk'){const q=sw?-1:0,up=fr===1,wg='#4e5878',wd='#2c3252',we='#b4c2ea',hr='#3c2e64',hs='#5c4a94',hh='#8a7ac8',sk='#eed8cc',go='#e8b030',gs='#9a6a14',orb='#7af0ff',zz='#fff6a0',ca=st||pose==='cast';if(st)ox=1;
    // Sturmflügel hinter ihr: einzelne Federn
    const wy=up?-5:0;[[0,9,11],[1,7,15],[2,5,16],[3,5,18],[4,6,14],[5,7,16],[6,8,11],[7,9,8]].forEach(([x,y,h],i)=>{A(x,y+q+wy,1,h,i%2?wd:wg);A(x,y+q+wy,1,1,we)});A(1,8+q+wy,2,1,we);A(3,6+q+wy,2,1,we);
    if(sw)A(2,10+q+wy,1,3,zz);
    // Haar weht nach hinten
    const t=fr?1:0;A(9,3+q,4,3,hr);A(7,5+q,6,4,hr);A(5-t,8+q,6,3,hr);A(4-t,11+q,4,2,hs);A(8,9+q,3,5,hr);A(9,14+q,1,2,hs);A(8,5+q,3,1,hs);A(6-t,9+q,3,1,hh);A(10,4+q,2,1,hh);
    // Kleid und Kragen
    A(9,19+q,8,3,b,1);A(8,22+q,10,3,b);A(6,25,14,3,b);A(10,20+q,1,7,l);A(16,21+q,1,6,d);A(12,19+q,1,9,go);A(13,22+q,1,6,gs);
    A(10,12+q,6,7,b,1);A(11,13+q,2,3,l);A(13,14+q,1,1,orb);A(10,18+q,6,1,go);A(10,12+q,6,1,go);
    A(9,8+q,2,6,d,1);A(9,7+q,1,2,d);
    // Wolke, auf der sie schwebt
    A(1,28,22,2,'#6a7294',1);A(3,26,5,2,'#6a7294');A(9,27,5,1,'#6a7294');A(15,26,6,2,'#6a7294');A(2,30,20,1,'#40476a');A(4,26,3,1,'#a8aec8');A(16,26,3,1,'#a8aec8');A(10,27,2,1,'#a8aec8');if(sw)A(12,30,1,1,zz);
    // Kopf
    A(14,10+q,2,2,sk);A(13,4+q,5,7,sk,1);A(12,3+q,6,2,hr);A(12,4+q,2,7,hr);A(17,9+q,1,1,adj(sk,.85));
    if(hu||bl)A(15,6+q,2,1,'#3a2a3a');else{A(15,6+q,2,1,'#1a1424');A(16,6+q,1,1,orb)}
    A(15,5+q,2,1,hr);A(16,9+q,1,1,'#9a4a5a');
    // Krone
    A(12,2+q,6,1,go);A(12,0+q,1,2,go);A(14,-1+q,1,3,go);A(16,0+q,1,2,go);A(17,1+q,1,1,go);A(13,1+q,1,1,gs);A(15,1+q,1,1,gs);A(14,-2+q,1,1,zz);A(14,2+q,1,1,orb);A(16,2+q,1,1,'#c02a4a');
    // Arm und Zepter
    const ry=st?-4:0;A(16,13+q,2,3,b);A(18,15+q+ry,2,2,b);A(20,15+q+ry,1,2,sk);
    A(21,4+q+ry,1,23,go);A(22,5+q+ry,1,21,gs);A(20,26+q+ry,3,1,gs);A(20,3+q+ry,3,1,go);A(19,2+q+ry,1,1,go);A(23,2+q+ry,1,1,go);
    A(20,-1+q+ry,3,3,ca?'#c8ffff':orb,1);A(21,0+q+ry,1,1,'#ffffff');
    if(ca){A(23,-2+q+ry,1,2,zz);A(22,-3+q+ry,1,1,zz);A(19,-3+q+ry,1,1,zz);A(23,4+q+ry,1,2,zz)}
    return P}
  if(o.mon==='mondlose'){const q=sw?-1:0,t=fr?1:0,hr='#2c2042',hs='#463a6a',hh='#8a7ac0',sk='#cfc4e8',skd='#9a8ec0',gw='#2a1e48',gd='#140c26',gt='#7a6ab8',
      pale='#f0ecff',ca=st||pose==='cast';if(st)ox=1;
    // schwarzer Mond mit fahlem Kranz hinter dem Kopf
    for(let y=-6;y<=12;y++){const w=Math.round(Math.sqrt(Math.max(0,81-(y-3)**2)));if(w>0){A(13-w,y+q,w*2,1,'#b8a8f0');if(w>1)A(14-w,y+q,w*2-2,1,'#4a3c80');if(w>2)A(15-w,y+q,w*2-4,1,'#06030c')}}
    A(9,-5+q,3,1,'#ffffff');A(5,1+q,1,2,'#ffffff');
    // die Toten hinter ihr: blasse Gesichter im Dunkel
    [[0,5,0],[-1,13,1],[1,20,0]].forEach(([x,y,k])=>{const b=(fr+k)%2;A(x+1,y+b,3,1,'#6a6298');A(x,y+1+b,5,3,'#6a6298');A(x+1,y+4+b,3,1,'#4a4278');A(x+2-b,y+5+b,2,2,'#3a3466');A(x+1,y+2+b,1,1,'#f0ecff');A(x+3,y+2+b,1,1,'#f0ecff');A(x+2,y+3+b,1,1,'#1a1428')});
    // langes Haar, weht nach hinten
    A(10,1+q,6,4,hr);A(8,3+q,6,8,hr);A(6-t,8+q,5,8,hr,1);A(5-t,15+q,4,7,hs,1);A(4,21+q,3,5,hs);A(7,10+q,3,10,hr);A(9,4+q,2,1,hh);A(7-t,10+q,1,5,hh);A(6-t,17+q,1,3,hh);A(5,22+q,1,2,hh);
    // Kleid aus Schatten mit fahlen Borten, unten in Fetzen
    A(10,11+q,7,8,gw,1);A(9,18+q,9,5,gw,1);A(8,22,11,4,gw,1);A(7,24,13,2,gw);A(18,20+q,1,4,gd);A(11,12+q,1,10,gt);A(16,13+q,1,8,gd);A(10,11+q,7,1,gt);A(9,22,9,1,gt);A(13,15+q,2,1,pale);
    for(let i=0;i<6;i++){const l=2+((i+fr)%3);A(7+i*2,26,2,l,i%2?gd:gw);A(7+i*2+(i%2),26+l,1,1,gt)}
    // Hals und Kopf (Blick nach rechts)
    A(13,9+q,2,2,sk);A(12,2+q,6,8,sk,1);A(11,1+q,7,2,hr);A(11,2+q,2,8,hr);A(13,3+q,1,1,hh);A(17,8+q,1,1,skd);
    if(hu||bl)A(15,5+q,2,1,'#3a2a5a');else{A(15,5+q,2,1,'#a8f0ff');A(16,5+q,1,1,'#ffffff')}
    A(15,6+q,1,3,'#24183a');A(16,8+q,1,1,'#7a4a7a');
    // Stirnreif mit Mondsichel
    A(11,1+q,7,1,'#e8e4f4');A(14,-1+q,3,2,pale);A(15,-1+q,2,1,'#06030c');
    // Arm nach vorn, eine kalte Mondflamme in der Hand
    const ry=st?-3:ca?-5:0;A(16,12+q,2,3,gw,1);A(18,13+q+ry,3,2,gw);A(21,13+q+ry,1,2,sk);
    A(21,10+q+ry,2,3,ca?'#ffffff':'#c8f4ff',1);A(22,9+q+ry,1,1,pale);if(ca){A(23,8+q+ry,1,1,pale);A(20,8+q+ry,1,1,hh);A(23,12+q+ry,1,1,hh)}
    return P}
  if(o.mon==='kraehe'){const q=sw?-2:0,up=fr===1,bk='#d8a040';if(st)ox=2;
    if(up){A(2,4+q,4,3,d);A(4,6+q,6,4,b);A(7,9+q,5,4,b);A(3,5+q,2,1,l)}else{A(1,18+q,6,3,d);A(3,15+q,8,4,b);A(2,19+q,3,2,d)}
    A(4,20+q,5,2,d);A(1,21+q,4,2,d);A(8,13+q,10,9,b,1);A(9,12+q,7,1,b);A(10,15+q,4,4,l);
    A(15,8+q,6,6,b,1);A(16,7+q,4,1,b);A(20,10+q,3,2,bk);A(21,12+q,2,1,adj(bk,.7));
    if(!bl&&!hu){A(18,10+q,1,1,'#ffe060')}else A(17,10+q,2,1,'#0a0a0a');
    A(11,22+q,1,3,bk);A(14,22+q,1,3,bk);A(10,25+q,3,1,bk);A(13,25+q,3,1,bk);
    if(o.big){A(15,5+q,2,2,'#9a2a6a');A(17,4+q,2,2,'#9a2a6a');A(19,5+q,1,2,'#9a2a6a');A(9,14+q,1,6,'#9a2a6a');A(12,13+q,1,1,'#e0a92c')}
    if(st){A(23,10+q,2,1,bk)}return P}
  if(o.mon==='wurzler'){const q=sw?1:0,gl='#c8e060';if(st)ox=2;
    A(4,26,2,5,d);A(2,30,3,1,d);A(9,26,2,5,d);A(8,30,4,1,d);A(15,26,2,5,d);A(16,30,3,1,d);
    A(4,14+q,14,13,b,1);A(6,12+q,10,2,b);A(5,16+q,1,8,d);A(10,15+q,1,9,d);A(14,17+q,1,7,d);A(7,14+q,2,1,l);
    A(1,16+q,3,2,d);A(0,18+q,2,4,d);A(18,15+q,4,2,d);A(21,13+q+(st?-3:0),2,4,d);
    A(6,11+q,4,2,'#4a7a3a');A(12,11+q,3,2,'#5a9a4a');A(9,10+q,2,1,'#5a9a4a');
    if(!bl&&!hu){A(8,18+q,2,2,gl);A(13,18+q,2,2,gl)}else{A(8,19+q,2,1,'#1a1008');A(13,19+q,2,1,'#1a1008')}
    A(9,22+q,5,1,'#1a1008');if(st)A(9,22+q,5,2,'#1a1008');return P}
  if(o.mon==='archivar'){const q=sw?1:0,rb='#3a2a4a',rb2='#4a3a5a',gl='#7af0ff',up=st?-3:0;if(st)ox=2;
    A(6,12+q,12,19-q,rb,1);A(5,28,14,3,rb);A(7,13+q,3,15,rb2);A(15,20,1,8,'#2a1a34');
    A(7,3+q,10,10,rb,1);A(9,5+q,6,7,b,1);A(10,7+q,2,2,'#1a1a1a');A(13,7+q,2,2,'#1a1a1a');
    if(!bl&&!hu){A(10,7+q,1,1,gl);A(13,7+q,1,1,gl)}A(11,10+q,3,1,d);
    A(2,17+q,6,7,'#7a2a2a',1);A(3,18+q,4,5,'#e8e0c8');A(5,18+q,1,5,'#a89c80');
    A(18,14+q+up,2,4,b);A(19,6+q+up,1,9,'#f0ece0');A(20,6+q+up,2,4,'#f0ece0');
    A(21,22+q,3,4,'#e8e0c8');A(1,9-q,3,3,'#e8e0c8');return P}
  if(o.mon==='wurm'){const q=sw?1:0,gl='#ff8a3a';if(st){ox=2;oy=-2}
    A(0,27,24,4,'#4a423c',1);A(2,25,20,2,'#5a524a');A(4,24,4,1,'#6a625a');A(15,24,5,1,'#6a625a');
    for(const[x,y,w,h]of[[5,20,10,6],[8,15+q,9,6],[11,10+q,8,6],[14,6+q,7,5]]){A(x,y,w,h,b,1);A(x+1,y+h-1,w-2,1,d);A(x+1,y,w-2,1,l)}
    A(8,22,1,2,gl);A(12,17+q,1,2,gl);A(15,12+q,1,2,gl);A(13,22,1,1,gl);
    A(18,3+q,6,8,b,1);A(19,2+q,4,1,l);
    if(!bl&&!hu){A(20,5+q,2,1,gl);A(22,5+q,1,1,'#ffe07a')}else A(20,5+q,3,1,'#1a1010');
    A(21,8+q,3,2,'#2a1010');A(22,8+q,1,1,'#f0e8d8');
    if(st){A(21,8+q,3,3,'#3a0a0a');A(24,8+q,2,1,gl);A(25,7+q,1,1,'#ffe07a')}return P}
  return P;
}
// Kaels Wolf: schwarz, in Rüstung, schaut nach links (zu den Gegnern). Rüstung (a), Stirnplatte (h) und Krallenschienen (w) sind sichtbar.
function wolfMake(o,A,P,pose,fr,sw){
  const b=o.body||'#211e2a',d=o.dark||'#0d0b12',l=adj(b,1.7),run=pose==='run'||pose==='strike',f=run?fr:0;
  const ko=pose==='ko',kneel=pose==='kneel'||ko,howl=pose==='victory'||pose==='cast',low=ko?4:kneel?2:0;
  const ar=o.a&&o.a.t==='wolf'?o.a:{},ac=ar.c||null,tr=ar.trim||'#e0a92c',hv=o.h||null,wv=o.w||null;
  // Schwanz, buschig und leicht gehoben
  A(20,12+sw+low,3,3,b,1);A(22,10+sw+low,2,3,b);A(21,15+low,2,3,b);A(22,10+sw+low,1,1,l);
  // Hinterbeine (hinten)
  A(17-(run?f*2:0),24,3,7-low,d,1);A(8+(run?f*2:0),24,3,7-low,d,1);
  // Körper
  A(6,16+low,16,9,b,1);A(8,16+low,12,1,l);A(9,23+low,10,2,d);A(19,17+low,3,6,adj(b,.85));
  // Vorderbeine
  A(6+(run?(1-f)*2-1:0),24,3,7-low,b,1);A(16-(run?(1-f)*2-1:0),24,3,7-low,b,1);
  A(5+(run?(1-f)*2-1:0),30-low,4,2,d);A(15-(run?(1-f)*2-1:0),30-low,4,2,d);
  if(wv){const wc=wv.c||'#b8bcc8';A(6+(run?(1-f)*2-1:0),27-low,3,2,wc);A(16-(run?(1-f)*2-1:0),27-low,3,2,wc);A(5+(run?(1-f)*2-1:0),31-low,1,1,'#f0f0f0');A(15-(run?(1-f)*2-1:0),31-low,1,1,'#f0f0f0')}
  // Rüstung: Rückenplatte und Halsberge
  if(ac){const aL=adj(ac,1.3),aD=adj(ac,.68);
    A(9,14+low,10,4,ac,1);A(9,14+low,10,1,aL);A(9,17+low,10,1,tr);A(12,15+low,1,1,aL);A(16,15+low,1,1,aL);
    A(5,16+low,4,6,ac,1);A(5,16+low,1,6,aL);A(5,21+low,4,1,tr);
    if(ar.mond){A(6,17+low,2,1,tr);A(6,18+low,1,2,tr);A(6,20+low,2,1,tr);A(10,12+low,1,2,tr);A(14,12+low,1,2,tr);A(18,12+low,1,2,tr)}
    if(ar.blatt){for(const x of[9,12,15]){A(x,12+low,3,2,'#4a8a3a',1);A(x,12+low,1,1,'#a8e07a')}A(6,17+low,2,2,'#5a9a3a');A(7,19+low,1,1,'#a8e07a')}
    if(ar.tab){A(11,18+low,6,5,ar.tab);A(11,22+low,6,1,tr)}}
  // Kopf (beim Angriff nach vorn, beim Sieg Schnauze hoch)
  const hx=pose==='strike'?-2:0,hy=(howl?-2:0)+low;
  A(1+hx,11+hy,9,8,b,1);A(2+hx,12+hy,6,1,l);
  A(4+hx,8+hy,2,4,b);A(7+hx,8+hy,2,4,b);A(4+hx,8+hy,1,1,l);A(5+hx,10+hy,1,2,'#5a3040');A(8+hx,10+hy,1,2,'#5a3040');
  if(howl){A(-1+hx,10+hy,4,3,b,1);A(-1+hx,10+hy,1,1,'#05040a')}
  else{A(-2+hx,15+hy,5,3,b,1);A(-2+hx,15+hy,1,1,'#05040a');A(-1+hx,17+hy,3,1,d)}
  if(pose==='strike'){A(-2+hx,18+hy,5,2,'#5a1a1a');A(-1+hx,18+hy,1,1,'#ffffff');A(2+hx,18+hy,1,1,'#ffffff')}
  if(o.eye==='hurt'||o.eye==='closed')A(3+hx,14+hy,2,1,'#05040a');else{A(3+hx,13+hy,2,2,'#ffc83a');A(3+hx,13+hy,1,1,'#fff6c0')}
  // Stirnplatte mit kleinem Kamm
  if(hv){const hc=hv.c||'#b8bcc8';A(3+hx,11+hy,6,2,hc,1);A(3+hx,11+hy,6,1,adj(hc,1.3));A(1+hx,13+hy,2,2,hc);A(5+hx,9+hy,1,2,tr);
    if(hv.mond){A(2+hx,8+hy,1,2,hv.mond);A(3+hx,10+hy,3,1,hv.mond);A(6+hx,8+hy,1,2,hv.mond)}
    if(hv.geweih){const g=hv.geweih;A(3+hx,7+hy,1,4,g);A(1+hx,6+hy,2,1,g);A(2+hx,4+hy,1,2,g);A(9+hx,6+hy,1,5,g);A(10+hx,6+hy,2,1,g);A(11+hx,4+hy,1,2,g)}}
  return P;
}
// Die Helden (Kael, Kaela, Gefährten, Nox) werden in helden.js gezeichnet und tragen sich hier ein
const HELD={};
// Kopfbedeckungen der großen Kampffigur (auch für die Helden in helden.js)
function hdHut(A,hv){
  const hc=hv.c,hk=adj(hc,.6),hL=adj(hc,1.3);
    if(hv.t==='kapuze'){A(7,1,11,5,hc,1);A(14,3,5,12,hc,1);A(6,4,2,2,hc);A(7,5,6,1,hk);A(8,2,4,1,hL);A(15,6,1,7,hk);A(17,4,1,8,hL)}
    if(hv.t==='reif'){A(7,5,10,1,hc);A(7,5,2,1,'#6ad0ff');A(7,5,1,1,'#ffffff')}
    if(hv.t==='krone'){A(7,3,10,3,hc,1);A(7,0,1,3,hc);A(11,-1,2,4,hc);A(16,0,1,3,hc);A(11,4,2,1,'#c8342c');A(8,4,1,1,'#6ad0ff');A(15,4,1,1,'#6ad0ff')}
    if(hv.t==='helm'){const gw=hv.wings,rim=gw||hk;
      if(hv.mond){const l=adj(gw,1.35);A(7,-6,2,2,gw);A(7,-4,3,2,gw);A(9,-3,6,2,gw);A(14,-4,3,2,gw);A(15,-6,2,2,gw);A(7,-6,1,3,l);A(9,-2,3,1,l);A(12,-5,1,2,'#b070ff')}
      if(hv.geweih){const h=hv.geweih,b=adj(h,.68),l=adj(h,1.3);
        A(16,-3,2,4,b);A(17,-6,2,4,b);A(19,-5,2,1,b);A(20,-7,1,2,b);A(16,-8,2,2,b);
        A(9,-2,2,2,h);A(8,-5,2,4,h);A(6,-7,2,3,h);A(5,-9,1,2,h);A(10,-6,2,2,h);A(11,-8,1,2,h);A(5,-4,3,1,h);A(8,-5,1,3,l);A(6,-7,1,2,l)}
      if(gw&&!hv.mond&&!hv.geweih){A(16,-1,3,5,gw,1);A(18,-3,3,5,gw,1);A(20,-4,2,3,adj(gw,1.25));A(17,3,4,2,adj(gw,.8),1)}
      A(9,-1,6,1,hc);A(7,0,10,2,hc,1);A(6,2,12,4,hc,1);          // Kuppel
      A(14,6,4,6,hc,1);A(14,11,4,1,hk);                            // Nackenschutz
      A(12,6,2,5,hc,1);A(12,10,2,1,hk);                            // Wangenschutz
      A(6,6,12,1,rim);for(const x of[9,12,15])A(x,6,1,1,gw?'#fff4c0':hL); // Randband mit Nieten
      A(6,6,1,4,hc);A(6,9,1,1,hk);                                 // Nasenschutz
      A(9,-1,4,1,hL);A(8,1,4,1,hL);A(7,2,1,3,hL);A(9,1,1,1,'#ffffff');A(15,0,1,5,hk);
      if(gw){A(9,3,3,2,gw);A(10,3,1,1,'#fff4c0');A(10,2,1,1,gw);A(10,5,1,1,gw)}
      if(hv.geweih){A(13,4,3,2,'#4a8a3a');A(15,3,2,2,'#5a9a3a');A(13,4,1,1,'#a8e07a');A(16,5,2,1,'#4a8a3a')}}
    if(hv.t==='hut'){A(4,3,16,2,hc,1);A(8,0,9,4,hc,1);A(8,3,9,1,hk)}
    if(hv.t==='mitra'){A(8,-3,8,7,hc,1);A(11,-4,2,1,hc);A(11,-2,2,6,'#ffffff')}
    EHD(hv,'g',A,hv);
}
function hdMake(o){
  const P=[];let ox=0,oy=0;const A=(x,y,w,h,c,s)=>P.push([x+ox,y+oy,w,h,c,s]);
  const pose=o.pose||'idle',fr=o.fr||0,sw=o.sw||0;
  if(o.mon)return monMake(o,P,pose,fr,sw);
  if(o.wolf)return(HELD.wolf||wolfMake)(o,A,P,pose,fr,sw);
  if(HELD.kampf&&HELD.haar[heId(o)])return(o.child?HELD.kind:HELD.kampf)(o,P,pose,fr,sw); // helden.js, nebenfiguren.js
  if(o.dog){const b=o.body,d=o.dark,l=adj(b,1.25),run=pose==='run'||pose==='strike',f=run?fr:0;
    A(0,13+sw,2,2,b);A(1,15,3,2,b);
    A(4-(run?f*2:0),24,3,7,d,1);A(13+(run?f*2:0),24,3,7,d,1);
    if(pose==='strike'){ox=-2;oy=-1}
    A(3,17,15,8,b,1);A(5,18,10,2,l);
    ox=0;oy=0;
    A(8+(run?(1-f)*2-1:0),24,3,7,b,1);A(16-(run?(1-f)*2-1:0),23,3,8,b,1);
    A(3,30,4,2,d);A(8,30,4,2,d);A(13,30,4,2,d);A(16,30,4,2,d);
    if(pose==='strike'){ox=-2;oy=-1}
    A(15,13,7,8,b,1);A(21,16,3,4,b,1);A(23,17,1,2,'#2a1a14');
    A(15,11,2,3,d);A(19,11,2,3,d);
    if(o.eye==='hurt'||o.eye==='closed')A(19,16,2,1,'#2a1a14');else A(19,15,2,2,'EYE');
    A(21,20,3,1,d);if(pose==='strike'){A(20,20,4,2,'#5a1a1a');A(21,20,1,1,'#ffffff');A(23,20,1,1,'#ffffff')}
    return P;
  }
  const sk=o.skin,skD=adj(sk,.8),skL=adj(sk,1.1),hair=o.hair,hd=adj(hair,.62),hl=adj(hair,1.4);
  if(o.child){
    const c=(o.a&&o.a.c)||'#888888',lg=o.legs||'#4a3a2a',run=pose==='run';
    if(o.hs==='long')A(13+sw,11,5,12,hair,1);
    A(13+(run&&fr?2:0),26,3,4,adj(lg,.8));A(13+(run&&fr?2:0),30,4,2,'#2a1a10');
    A(9-(run&&fr?2:0),26,3,4,lg,1);A(8-(run&&fr?2:0),30,4,2,'#3a2618');
    A(14,20,3,5,adj(c,.8));
    A(9,19,7,8,c,1);A(9,25,7,1,adj(c,.7));
    if(pose==='cast'||pose==='victory'){A(7,13,3,6,c,1);A(6,11,3,3,sk)}else{A(8,20,3,4,c,1);A(6,22,3,2,sk)}
    A(8,9,9,10,sk,1);A(7,13,1,2,sk);hdEyes(A,9,13,o.eye,sk);A(9,17,2,1,adj(sk,.7));A(11,16,1,1,'#f0a0a0');A(13,13,2,2,skD);
    A(8,7,10,4,hair,1);A(14,9,4,7,hair,1);A(7,10,3,2,hair);A(10,8,3,1,hl);
    return P;
  }
  const ar=o.a||{t:'tunic',c:'#777777'},hv=o.h,wv=o.w,cape=ar.cape||o.cape||(ar.gold?'#e0a92c':null);
  const c=ar.c||'#777777',d=adj(c,.66),l=adj(c,1.3);
  const plate=ar.t==='platte',robe=ar.t==='robe';
  const legC=plate?ar.c:(o.legs||'#4a3a2a'),boot=plate?adj(ar.c,.72):(o.boots||'#3a2618');
  const armC=ar.t==='leder'||ar.bare?sk:c;
  const PS=POSE[pose]||{},kneel=pose==='kneel';
  const UX=PS.dx||0,UY=robe&&kneel?2:(PS.dy||0);
  const up=()=>{ox=UX;oy=UY},down=()=>{ox=0;oy=0};P.ho=[UX,UY];
  const LG=LEGS[pose==='run'?'run'+fr:pose==='hurt'?'wind':pose]||LEGS.idle;
  up();
  const ib0=P.length;
  if(hv&&hv.t==='kapuze')A(9,1,11,15,hv.c,1);
  if(o.hs==='long'){const L=o.hmid?11:18;A(13+sw,4,7,L,hair,1);A(14+sw,L+2,5,3,hd)}
  if(o.hs==='tied'){A(15+sw,7,3,4,hair,1);A(16+sw,10,3,8,hair,1);A(17+sw,17,2,3,hd);A(15+sw,8,3,1,'#5a3a2a');A(17+sw,11,1,5,hl)}
  if(o.hs==='braid'){A(13,4,6,10,hair,1);for(let i=0;i<4;i++){A(16+sw+(i>1?1:0),13+i*2,3,2,i%2?hd:hair,1);A(16+sw+(i>1?1:0),13+i*2,1,1,hl)}A(17+sw,21,3,1,'#4f9b62');A(18+sw,22,2,2,hair)}
  const ib1=P.length;
  if(cape){const fl=pose==='run'||pose==='strike'?2:sw;A(14,14,6,13,cape,1);A(16+fl,25,6,4,cape,1);A(15,15,1,10,adj(cape,1.25));A(20+fl,26,2,2,adj(cape,.75));if(o.hero){A(16+fl,28,6,1,'#e0a92c')}}
  if(o.scarf){const fast=pose==='run'||pose==='strike'||pose==='wind',sc=o.scarf,sd=adj(sc,.7);
    if(fast){A(15,11,5,2,sc,1);A(19,10,4,2,sc,1);A(22,9+fr,2,2,sd);A(18,13,3,2,sd,1)}
    else{A(15,12,3,3,sc,1);A(17,14,2,5+sw,sc,1);A(18,15,2,4,sd,1);A(17,19+sw,3,1,'#e0a92c')}}
  ERD(ar,'h',A,ar);
  if(ar.shield){A(14,15,7,10,ar.shield,1);A(15,16,5,8,adj(ar.shield,1.2));A(17,16,1,8,'#f4d060');A(15,19,5,1,'#f4d060')}
  down();
  const fb=adj(boot,.8),fl_=adj(legC,.78);
  if(kneel&&!robe){A(13,28,3,3,fl_,1);A(13,30,6,2,fl_,1);A(18,29,3,3,fb,1)}
  else{const L=LG[0];if(!robe){A(L[0],L[1],3,4,fl_,1);A(L[2],L[3],3,3,fl_,1)}A(L[4],29,5,3,fb,1)}
  up();
  A(15,15,3,6,adj(armC,.75),1);A(15,21,3,2,skD);
  down();
  if(!robe){
    if(kneel){A(9,28,4,3,legC,1);A(5,27,5,3,legC,1);A(5,29,3,2,legC,1);A(3,30,5,2,boot,1);A(4,30,3,1,adj(boot,1.3))}
    else{const L=LG[1];A(L[0],L[1],3,4,legC,1);A(L[2],L[3],3,3,legC,1);A(L[4],29,5,3,boot,1);A(L[4]+1,29,3,1,adj(boot,1.3));
      if(plate){A(L[2],L[3],3,1,adj(legC,1.3));A(L[2]+1,L[3],1,1,'#ffffff');A(L[4],31,5,1,ar.trim)}else{A(L[4],30,5,1,adj(boot,.7))}}
  }
  up();
  const tr=ar.trim||d,gold='#e0a92c';
  switch(ar.t){
    case 'robe':{const sa=ar.sash||adj(tr,.8);
      A(9,14,8,9,c,1);A(7,22,12,8,c,1);A(6,28,13,3,c,1);A(6,30,13,1,d);
      A(13,15,1,6,adj(c,.88));A(16,23,1,6,adj(c,.85));A(12,24,1,5,adj(c,.9));A(8,24,1,5,adj(c,1.08));
      A(9,14,2,17,tr);A(9,14,1,17,adj(tr,1.25));
      for(let x=7;x<19;x+=2)A(x,29,1,1,tr);
      A(10,13,5,2,tr,1);A(11,13,3,1,adj(tr,1.3));
      A(9,21,8,1,sa);A(15,21,2,6,sa,1);A(16,26,1,2,adj(sa,.75));
      if(ar.sash){A(12,17,1,2,gold);A(12,19,1,1,'#fff4c0')}
      down();{const L=LG[1];A(pose==='run'?L[4]:5,30,4,2,boot,1)}up();break}
    case 'platte':
      A(9,14,8,9,c,1);A(10,15,3,6,l);A(12,14,1,8,adj(c,.85));A(13,15,1,6,adj(c,1.12));
      A(9,18,8,1,adj(c,.74));A(9,20,8,1,adj(c,.8));A(10,18,2,1,adj(c,.9));
      A(9,13,7,2,adj(c,.9),1);A(10,13,5,1,l);
      A(9,22,8,1,ar.trim);A(12,22,2,1,'#e0c060');A(12,22,1,1,'#fff4c0');
      A(9,23,4,3,adj(c,.92),1);A(13,23,4,3,adj(c,.8),1);A(9,25,8,1,ar.trim);A(10,23,2,1,l);
      if(ar.gold){A(10,16,2,3,gold);A(10,17,2,1,'#fff4c0');A(9,14,8,1,gold);A(14,16,1,1,gold);A(14,19,1,1,gold)}
      break;
    case 'kette':
      A(9,14,8,9,c,1);for(let y=14;y<23;y+=2)for(let x=9+((y/2)%2);x<17;x+=2)A(x,y,1,1,d);
      A(9,23,8,3,c,1);for(let x=10;x<17;x+=2)A(x,24,1,1,d);for(let x=9;x<17;x+=2)A(x,26,1,1,c);
      if(ar.tab){A(9,15,4,12,ar.tab,1);A(9,15,1,12,adj(ar.tab,1.25));A(10,18,2,3,tr||gold);A(10,19,2,1,'#fff4c0');A(9,17,1,1,tr||gold);A(12,19,1,1,tr||gold);A(9,26,4,1,tr||gold);A(9,15,4,1,tr||gold)}
      A(9,22,8,1,'#5a3a1a');A(12,22,2,1,'#e0c060');A(15,22,2,3,'#6a4426',1);A(15,23,2,1,'#8a6436');
      break;
    case 'leder':
      A(9,14,8,9,c,1);for(let i=0;i<7;i++)A(9+i,15+i,1,1,d);A(11,13,5,3,d,1);A(12,13,3,1,adj(c,1.2));
      for(let y=15;y<22;y+=2)A(16,y,1,1,adj(c,1.3));for(let x=10;x<15;x+=2)A(x,21,1,1,adj(c,1.3));
      A(11,17,2,1,'#c0a050');
      if(ar.studs)for(const[x,y]of[[10,17],[13,19],[15,16],[11,20],[12,13],[14,13],[14,21],[10,15]])A(x,y,1,1,'#e8e8f0');
      A(9,22,8,1,'#2c2018');A(12,22,2,1,'#c0a050');
      A(9,23,2,3,adj(c,.88),1);A(12,23,2,3,adj(c,.78),1);A(15,23,2,3,adj(c,.88),1);for(const x of[9,12,15])A(x+1,25,1,1,'#c0a050');
      break;
    case 'schuppe':
      A(9,14,8,9,c,1);for(let y=14;y<22;y+=2)for(let x=9+((y/2)%2);x<17;x+=2){A(x,y+1,2,1,d);A(x,y,1,1,l)}
      A(10,13,6,2,'#c0a050',1);A(11,13,3,1,'#e8c870');
      A(9,22,8,1,'#3a2a18');A(12,22,2,1,'#c0a050');
      A(9,23,8,3,d,1);for(let x=9;x<17;x+=2)A(x,23,1,1,l);for(let x=10;x<17;x+=2)A(x,25,1,1,adj(c,.55));
      break;
    default:A(9,14,8,9,c,1);A(9,14,3,1,sk);A(10,15,1,1,skD);A(11,14,1,4,adj(c,.78));A(10,16,1,1,adj(c,1.3));A(10,18,1,1,adj(c,1.3));
      A(13,15,1,6,adj(c,.9));A(9,22,8,1,o.belt||adj(c,.5));A(12,22,1,1,'#c0a050');A(15,22,2,2,'#6a4426');A(9,23,8,2,adj(c,.85),1);
  }
  ERD(ar,'b',A,ar);
  if(cape)A(14,13,2,2,'#e0a92c');
  A(11,12,3,3,skD);
  if(o.scarf){A(9,12,7,3,o.scarf,1);A(9,12,7,1,adj(o.scarf,1.25));A(10,14,5,1,adj(o.scarf,.7))}
  if(o.seal){A(12,19,3,3,'SEAL')}
  if(o.bseal){A(12,18,2,1,'#e0a82c');A(12,19,3,2,'#e0a82c');A(12,20,1,1,'#b07a14');A(13,19,1,1,'#fff0a0');A(14,18,1,1,'#5a3a08');A(11,16,1,2,'#5a3a2a');A(15,16,1,2,'#5a3a2a')}
  const ih0=P.length;
  A(7,3,10,10,sk,1);A(8,13,6,1,sk);A(6,8,1,2,sk);A(7,4,2,8,skL);
  A(13,8,2,3,skD);A(13,9,1,1,adj(sk,.65));
  {const es=(!o.eye||o.eye==='open')&&o.pid?(pose==='victory'?'happy':pose==='cast'?'focus':'open'):o.eye;
  hdEyes(A,8,8,es,sk,o.pid);
  if(o.pid==='brann'){A(8,6,4,2,o.eye==='hurt'?adj(hd,.8):hd);A(10,7,1,1,adj(sk,.75))}
  else if(o.pid==='lyra'||o.pid==='kaela')A(8,6,3,1,hd);
  else A(8,7,3,1,o.eye==='hurt'||es==='focus'?adj(hd,.8):hd);}
  const shout=pose==='strike'||pose==='hurt'||(pose==='victory'&&!o.pid);
  if(shout){A(8,11,2,2,'#6a2a2a');A(8,11,2,1,'#f4f0f0')}
  else if(o.pid&&pose==='victory'){A(8,11,3,1,'#6a2a2a');A(9,12,1,1,'#6a2a2a')}
  else if(o.pid&&pose==='cast')A(8,12,1,1,'#6a2a2a');
  else A(8,12,2,1,adj(sk,.68));
  if(o.fem)A(10,11,1,1,'#f09a9a');
  if(o.beard){A(7,10,7,4,o.beard,1);A(6,10,1,2,o.beard);A(8,11,2,1,shout?'#3a1a1a':adj(o.beard,.5));A(12,7,2,4,o.beard)}
  const hs=o.hs||'short',cap=hv&&['helm','kapuze','mitra'].includes(hv.t);
  if(hs==='bald'){if(!cap){A(8,3,6,1,adj(sk,1.2));A(9,4,3,1,adj(sk,1.1))}}
  else if(cap){ // Haar unter Helm/Kapuze: nur Strähnen, die herausschauen
    if(hv.t==='kapuze'){A(7,6,3,1,hair);A(7,6,1,2,hair);A(8,6,1,1,hl)}
    if(hs==='long'){A(15+sw,9,4,10,hair,1);A(16+sw,12,1,6,hd)}
    if(o.hero&&hv.t==='helm'){A(17,11,2,2,hair);A(18,12,1,1,hl)}
    if(hs==='wild'){A(17,10,3,2,hair);A(18,9,2,1,hair);A(19,11,1,1,hd);A(17,10,1,1,hl);if(hv.t==='helm')A(6,6,1,1,hair)}
    if(hs==='braid'){A(15,9,3,4,hair,1);A(16,9,1,2,hl)}
  }
  else{
    A(7,1,11,4,hair,1);A(13,3,5,8,hair,1);A(6,3,4,2,hair);A(7,5,2,1,hair);A(9,1,4,1,hl);if(hs==='wild'||hs==='braid'){A(14,4,1,1,hl);A(15,6,1,1,hl)}else A(14,4,2,3,hl);A(12,2,1,2,hd);
    if(hs==='spiky'){A(5,2,3,2,hair);A(4,3,2,1,hair);A(9,-1,3,2,hair);A(13,-1,3,2,hair);A(16,1,3,3,hair);A(18+sw,3,2,3,hair);A(17+sw,8,2,3,hair);A(10,-1,1,1,hl);A(14,-1,1,1,hl);A(17,2,1,1,hd);
      if(o.hero){A(11,-2,2,2,hair);A(12,-3,1,1,hl);A(5,4,3,2,hair);A(6,6,2,3,hair);A(6,6,1,2,hl);A(19+sw,5,2,2,hair);A(18+sw,10,2,2,hd);A(15,0,2,1,hl)}}
    if(hs==='long'){A(15+sw,9,4,o.hmid?6:10,hair,1);A(6,5,1,3,hair);A(16+sw,12,1,o.hmid?3:6,hd)}
    if(hs==='short')A(16,5,2,4,hair);
    if(hs==='back'){A(14,0,4,2,hair);A(16,1,3,3,hair);A(18,3,2,3,hair);A(17,6,2,4,hair);A(16,9,2,2,hd);A(19,4,1,2,hd);A(10,0,4,1,hl);A(15,1,2,1,hl);A(8,5,1,2,hair);A(8,5,1,1,hl);A(16,5,1,2,hd)}
    if(hs==='braid'){A(6,5,1,3,hair);A(15,9,3,4,hair,1);A(7,1,3,1,hd);A(11,1,1,3,hd)}
    if(hs==='tied'){A(14,0,4,2,hair);A(16,1,3,3,hair);A(17,4,2,4,hair);A(10,0,4,1,hl);A(15,1,2,1,hl);A(7,4,2,1,hair);A(7,5,1,4,hair);A(8,5,1,2,hd);A(16,5,1,2,hd)}
    if(hs==='wild'){A(6,1,2,2,hair);A(8,-1,2,2,hair);A(11,-1,2,2,hair);A(14,0,2,2,hair);A(17,2,2,2,hair);A(18,6,2,2,hair);A(16,9,3,2,hair);A(5,3,2,1,hair);
      A(8,-1,1,1,hl);A(11,-1,1,1,hl);A(15,1,1,1,hd);A(18,3,1,1,hd);A(17,10,1,1,hd);A(10,2,1,2,hd)}
  }
  if(hv)hdHut(A,hv);
  if(HEADK>1){const pv=[12+UX,14+UY];const a=headScale(P.splice(ih0),pv);P.push(...a);const b=headScale(P.splice(ib0,ib1-ib0),pv);P.splice(ib0,0,...b)}
  // Zeichen der Fraktion auf der Schulter: Sichelmond oder Blätter
  const zeichen=()=>{if(ar.mond){A(11,13,3,1,ar.mond);A(10,14,2,2,ar.mond);A(11,16,3,1,ar.mond);A(13,14,1,1,'#ffffff')}
    if(ar.blatt){A(9,12,7,2,'#4a8a3a',1);A(10,14,2,2,'#5a9a3a');A(14,14,2,2,'#5a9a3a');A(10,12,1,1,'#a8e07a');A(13,12,1,1,'#a8e07a');A(15,14,1,1,'#a8e07a')}};
  const H=PS.h;
  if(!H){
    if(robe){A(8,15,5,6,c,1);A(4,19,6,4,c,1);A(4,22,6,1,ar.trim||d);A(2,19,3,3,sk,1)}
    else{
      if(plate){A(10,13,6,5,c,1);A(10,13,6,1,l);A(10,15,6,1,adj(c,.8));A(10,17,6,1,ar.trim);A(12,14,1,1,'#ffffff')}else A(10,14,3,4,armC,1);
      A(7,17,4,3,armC,1);A(4,18,4,3,armC,1);A(2,18,3,3,plate?d:sk,1);A(2,20,1,1,plate?adj(d,.8):skD);
      if(plate){A(4,19,4,1,adj(c,.8));A(8,17,1,3,l)}
      if(ar.t==='kette'){A(5,18,1,1,d);A(7,19,1,1,d);A(9,18,1,1,d)}
      if(ar.t==='leder'||ar.bare)A(4,18,2,3,'#5a3a20',1);
      if(ar.t==='schuppe'){A(5,18,2,1,d);A(8,17,2,1,d)}
      if(o.hero)A(5,18,1,3,'#e0a92c');
    }
    ERD(ar,'s',A,ar);
    zeichen();
    if(wv){ox=0;oy=0;const W=[];hdWeapon((x,y,w,h,c,s)=>W.push([x+UX,y+UY,w,h,c,s]),wv);P.push(...W)}
  }else{
    const sx=11,sy=17,hx=H[0],hy=H[1],n=Math.max(Math.abs(hx-sx),Math.abs(hy-sy)),th=robe?4:3,col=robe?c:armC;
    for(let i=0;i<=n;i++){const x=Math.round(sx+(hx-sx)*i/n),y=Math.round(sy+(hy-sy)*i/n);A(x-1,y-1,th,th,col,0)}
    if(robe){const tx=Math.round(sx+(hx-sx)*.82),ty=Math.round(sy+(hy-sy)*.82);A(tx-1,ty-1,4,1,ar.trim||d)}
    if(plate){A(10,13,6,5,c,1);A(10,13,6,1,l);A(10,17,6,1,ar.trim)}
    ERD(ar,'s',A,ar);
    zeichen();
    A(hx-1,hy-1,3,3,plate?d:sk,1);
    if(wv){const W=[];hdWeapon((x,y,w,h,c,s)=>W.push([x,y,w,h,c,s]),wv);
      const vert=['stab','gabel','speer','krumm','stock'].includes(wv.t),base=vert?-90:-135;
      if(wv.t==='korb'){for(const p of W)P.push([p[0]+hx-3+UX,p[1]+hy-19+UY,p[2],p[3],p[4],p[5]])}
      else for(const p of rotWeapon(W,(PS.a||base)-base,[hx+UX,hy+UY]))P.push(p);
    }
  }
  return P;
}
const glowC=document.createElement('canvas'),glowX=glowC.getContext('2d');
function fig(o,x,y,s,opt={}){
  const c2=opt.ctx||g,sh=opt.shadow,ch=o.child,hd=!!opt.hd;let flip=!!opt.flip,P;
  const gw=hd?24:16,gh=hd?32:24;
  if(hd)P=hdBuild(o);
  else if(opt.side){if(o.dog){P=build(o);flip=!flip}else P=sideBuild(o)}else P=build(o,opt.back);
  const R=(px,py,w,h)=>{const X=flip?gw-px-w:px,x0=Math.round(x+X*s),y0=Math.round(y+py*s);c2.fillRect(x0,y0,Math.round(x+(X+w)*s)-x0,Math.round(y+(py+h)*s)-y0)};
  c2.save();
  if(opt.alpha!=null)c2.globalAlpha=opt.alpha;
  let horns=hd?(ch?[[9,4,2,4],[14,4,2,4],[8,3,1,1],[16,3,1,1]]:o.dog?[]:[[8,-6,2,4],[15,-6,2,4],[7,-7,1,1],[17,-7,1,1]]):opt.side?(ch?[[6,6,1,2],[9,6,1,2],[5,5,1,1],[10,5,1,1]]:[[7,0,1,2],[10,0,1,2],[6,-1,1,1],[11,-1,1,1]]):ch?[[5,6,1,2],[10,6,1,2],[4,5,1,1],[11,5,1,1]]:[[4,0,1,2],[11,0,1,2],[3,-1,1,1],[12,-1,1,1]];
  if(hd&&P.ho)horns=horns.map(h=>[h[0]+P.ho[0],h[1]+P.ho[1],h[2],h[3]]);
  const oc=c=>sh?'#07020d':c[0]==='#'?adj(c,hd?.34:.3):'#1a1020';
  if(sh&&!opt.tint&&!o.child&&!opt.noAura){
    // pulsierende Schattenaura: Silhouette, vergrößert, auf eigener Ebene
    const pd=3,top=6,GW=(gw+pd*2)*s,GH=(gh+pd+top+2)*s;
    if(glowC.width!==GW||glowC.height!==GH){glowC.width=GW;glowC.height=GH}else glowX.clearRect(0,0,GW,GH);
    glowX.fillStyle='#b050ff';
    const G=(px,py,w,h)=>{const X=flip?gw-px-w:px;glowX.fillRect((X+pd)*s,(py+top)*s,w*s,h*s)};
    for(const p of P){G(p[0]-2,p[1]-1,p[2]+4,p[3]+2);G(p[0]-1,p[1]-2,p[2]+2,p[3]+4)}
    if(!o.dog)for(const h of horns){G(h[0]-2,h[1]-1,h[2]+4,h[3]+2)}
    const a0=opt.alpha!=null?opt.alpha:1;
    c2.globalAlpha=a0*(.2+.09*Math.sin(now/240+x*.07));c2.drawImage(glowC,Math.round(x-pd*s),Math.round(y-top*s));c2.globalAlpha=a0;
  }
  if(!opt.nurPuls)for(const p of P){if(p[5]===2)continue;c2.fillStyle=oc(p[4]);R(p[0]-1,p[1],p[2]+2,p[3]);R(p[0],p[1]-1,p[2],p[3]+2)}
  if(sh&&!o.dog){c2.fillStyle='#07020d';for(const h of horns){R(h[0]-1,h[1],h[2]+2,h[3]);R(h[0],h[1]-1,h[2],h[3]+2)}}
  let seal=opt.nurPuls&&P.find(p=>p[4]==='SEAL')||null;
  if(!opt.nurPuls)for(const p of P){
    const c=p[4];
    if(c==='EYE'){c2.fillStyle=sh?'#ff3a5c':o.seal&&o.pid!=='kaela'?'#8a5208':'#1c1424';R(p[0],p[1],p[2],p[3]);continue}
    if(c==='SEAL'){c2.fillStyle=opt.tint||'#e8a820';R(p[0],p[1],p[2],p[3]);c2.fillStyle=opt.tint||'#fff6c0';R(p[0]+(p[2]>2?1:0),p[1]+(p[3]>2?1:0),1,1);seal=p;continue}
    if(c==='HL'){c2.fillStyle=sh?'#ffd0dc':'#ffffff';R(p[0],p[1],p[2],p[3]);continue}
    if(c==='IRI'){c2.fillStyle=sh?'#ff3a5c':o.seal&&o.pid!=='kaela'?'#d08a18':(PFACE[o.pid||o.nf]||{}).iris||'#3a4a8a';R(p[0],p[1],p[2],p[3]);continue}
    c2.fillStyle=opt.tint||(sh?shade(c):c);R(p[0],p[1],p[2],p[3]);
    if(p[5]&&!opt.tint&&p[2]>1&&p[3]>1){
      if(!sh){c2.fillStyle=adj(c,1.16);R(p[0],p[1],1,p[3]);if(hd||p[2]>2&&p[3]>2){c2.fillStyle=adj(c,1.1);R(p[0],p[1],p[2],1)}}
      else{c2.fillStyle='#6c3399';R(p[0],p[1],1,p[3]);c2.fillStyle='#5a2a84';R(p[0],p[1],p[2],1)}
      c2.fillStyle=sh?SH[0]:adj(c,.74);R(p[0]+p[2]-1,p[1],1,p[3]);R(p[0],p[1]+p[3]-1,p[2],1);
    }
  }
  if(!sh&&!opt.tint&&!opt.still)for(const v of[o.w,o.a,o.h])if(v&&v.glow){ // epische Ausrüstung: leuchtende Stellen pulsieren
    const n=parseInt(v.glow.slice(1),16),pu=.5+.5*Math.sin(now/300+x*.05);c2.fillStyle=`rgba(${n>>16},${(n>>8)&255},${n&255},${(.1+.2*pu).toFixed(3)})`;
    for(const p of P)if(p[4]===v.glow){R(p[0]-1,p[1],p[2]+2,p[3]);R(p[0],p[1]-1,p[2],p[3]+2)}}
  if(seal&&!opt.tint&&!opt.still){const pu=.5+.5*Math.sin(now/260);c2.fillStyle=`rgba(255,214,110,${.18+.3*pu})`;R(seal[0]-1,seal[1]-1,seal[2]+2,seal[3]+2);if(hd){c2.fillStyle=`rgba(255,214,110,${.1*pu})`;R(seal[0]-3,seal[1]-3,seal[2]+6,seal[3]+6)}}
  if(sh){
    if(!o.dog){c2.fillStyle=opt.tint||'#5b2a80';for(const h of horns)R(...h)}
    c2.fillStyle='rgba(255,58,92,.35)';
    for(const p of P)if(p[4]==='EYE'){R(p[0]-1,p[1],p[2]+2,p[3]);if(hd){c2.fillStyle='rgba(255,58,92,.18)';R(p[0]-2,p[1]-1,p[2]+4,p[3]+2);c2.fillStyle='rgba(255,58,92,.35)'}}
    if(!opt.still){const k=Math.floor(now/140);c2.fillStyle=SH[2];
    const n=hd?8:5;for(let i=0;i<n;i++)R(3+i*2+((k+i)%2),gh-1+((k+i)%3),1,1)}
  }
  c2.restore();
}

/* ---------- Kacheln ---------- */
const SOLID=new Set('#TR~HDECrWKIwbNMPYGZOAJuBgUQ');
const tileCache={};
function tileImg(ch,v){
  const k=ch+v;if(tileCache[k])return tileCache[k];
  const c=document.createElement('canvas');c.width=c.height=16;paint(c.getContext('2d'),ch,v);return tileCache[k]=c;
}
function paint(t,ch,v){
  let sd=(ch.charCodeAt(0)*131+v*977+7)|0;
  const r=()=>((sd=(sd*1103515245+12345)&0x7fffffff)/0x7fffffff);
  const R=(x,y,w,h,c)=>{t.fillStyle=c;t.fillRect(x,y,w,h)};
  const sp=(n,cols)=>{for(let i=0;i<n;i++)R(r()*16|0,r()*16|0,1,1,cols[i%cols.length])};
  const grass=()=>{R(0,0,16,16,'#4c8a3c');sp(10,['#5ea04a','#3d7531']);for(let i=0;i<2;i++){const x=r()*13|0,y=r()*13|0;R(x,y,1,2,'#6ab352');R(x+2,y+1,1,1,'#6ab352')}};
  switch(ch){
    case 'a':R(0,0,16,16,'#6a625a');sp(18,['#5a524a','#7a726a','#4a423c','#8a7e72']);if(v===1){R(5,9,3,1,'#3a322c');R(11,4,2,1,'#3a322c')}if(v===2)R(8,12,1,1,'#c86a3a');break;
    case 'u':R(0,0,16,16,'#6a625a');R(1,4,14,12,'#3a302a');for(let y=5;y<16;y+=4){const o=(y/4|0)%2*3;for(let x=1+o;x<15;x+=6)R(x,y,5,3,'#4a3e36')}R(1,3,5,1,'#3a302a');R(9,1,5,3,'#3a302a');R(10,1,3,1,'#5a4e44');R(3,8,2,5,'#1e1814');R(11,6,2,3,'#1e1814');break;
    case 'B':R(0,0,16,16,'#6a625a');sp(8,['#5a524a','#7a726a']);R(7,3,3,13,'#2a201a');R(8,3,1,13,'#3a2e26');R(3,5,4,1,'#2a201a');R(3,3,1,2,'#2a201a');R(10,7,4,1,'#2a201a');R(13,5,1,2,'#2a201a');R(6,14,5,2,'#1e1814');break;
    case 'g':R(0,0,16,16,'#6a625a');sp(10,['#5a524a','#7a726a']);R(3,11,10,4,'#4a3a2a');R(4,10,8,1,'#5a4a36');R(7,1,2,11,'#7a5a3a');R(4,4,8,2,'#7a5a3a');R(7,1,1,11,'#9a7a4a');break;
    case 'U':R(0,0,16,16,'#6a625a');sp(8,['#5a524a']);R(1,4,14,11,'#7a7888');R(2,5,12,9,'#5a5866');R(4,6,8,6,'#14121c');R(5,7,6,3,'#1e1a28');R(2,4,12,1,'#9a98a8');R(1,1,1,4,'#3a2a1a');R(14,0,1,5,'#3a2a1a');R(1,1,6,1,'#3a2a1a');break;
    case 'Q':R(0,0,16,16,'#3a2418');R(1,1,14,14,'#2a180e');for(let y=2;y<15;y+=5){R(1,y+3,14,1,'#5a3a22');for(let x=2;x<14;x+=2)R(x,y,1+(x*7+y)%2,3,['#8a2a2a','#2a4a8a','#3a6a3a','#8a6a2a','#5a2a5a'][(x+y+v)%5])}break;
    case '.':grass();break;
    case 'F':grass();for(let i=0;i<4;i++){const x=1+r()*12|0,y=1+r()*12|0;R(x,y,2,2,['#f4e25c','#f08aa8','#ffffff','#9ad0ff'][i]);R(x,y+2,1,1,'#2f6b2a')}break;
    case ',':R(0,0,16,16,'#b9925f');sp(14,['#a47d4f','#caa676','#9b7447']);break;
    case 'f':R(0,0,16,16,'#9f9a8c');for(let y=0;y<16;y+=4){const o=(y/4)%2*4;for(let x=-4;x<16;x+=8)R(x+o,y,7,3,'#b0ab9c')}sp(6,['#8a8576']);break;
    case '#':R(0,0,16,16,'#575566');for(let y=0;y<16;y+=5){const o=(y/5)%2*4;for(let x=-4;x<16;x+=8)R(x+o+1,y+1,6,3,'#6e6c80')}R(0,0,16,1,'#8a88a0');break;
    case 'T':grass();R(7,11,2,4,'#5b3a22');R(2,3,12,8,'#2c6331');R(3,1,10,11,'#2c6331');R(4,2,6,4,'#3f8a43');R(3,9,10,2,'#1f4d26');R(5,3,2,1,'#5aa85a');break;
    case '~':R(0,0,16,16,'#2c5fb0');R((v*4)%16,4,5,1,'#5a8ee0');R((v*4+8)%16,10,5,1,'#5a8ee0');R((v*4+3)%16,13,3,1,'#4a7ed0');break;
    case 'R':R(0,0,16,16,'#a3443a');for(let y=1;y<16;y+=4)R(0,y,16,1,'#83322a');for(let y=3;y<16;y+=8)for(let x=2;x<16;x+=6)R(x,y,1,2,'#83322a');break;
    case 'H':R(0,0,16,16,'#dbcaa6');R(0,0,16,2,'#6e4a2c');R(0,0,2,16,'#6e4a2c');R(14,0,2,16,'#6e4a2c');R(5,5,6,5,'#2e4a78');R(7,5,1,5,'#6e4a2c');R(5,7,6,1,'#6e4a2c');R(5,10,6,1,'#9a8a6a');break;
    case 'D':R(0,0,16,16,'#dbcaa6');R(0,0,16,2,'#6e4a2c');R(4,3,8,13,'#5e3a20');R(5,4,6,12,'#7a4c2a');R(9,10,1,1,'#e0c060');break;
    case 'C':R(0,0,16,16,'#ece5d2');R(0,5,16,1,'#cfc5ab');R(0,11,16,1,'#cfc5ab');R(8,0,1,5,'#cfc5ab');R(3,6,1,5,'#cfc5ab');R(12,6,1,5,'#cfc5ab');R(0,13,16,2,'#e0a92c');break;
    case 'E':R(0,0,16,16,'#ece5d2');R(2,1,12,15,'#e0a92c');R(4,3,8,13,'#5a3a18');R(7,3,2,13,'#7a5228');R(6,5,4,1,'#e0a92c');R(7,4,2,3,'#e0a92c');break;
    case 'x':R(0,0,16,16,'#5a4c44');sp(18,['#3c322c','#74655a','#2e2622']);break;
    case 'r':grass();R(3,5,10,9,'#7a7888');R(4,4,8,2,'#9a98a8');R(3,12,10,2,'#5a5866');break;
    case 'W':R(0,0,16,16,'#2c2733');R(1,1,7,6,'#3b3445');R(8,8,7,6,'#3b3445');R(2,1,4,1,'#4c4458');R(9,8,4,1,'#4c4458');break;
    case 'c':R(0,0,16,16,'#575062');sp(12,['#4a4454','#665e72']);break;
    case 'K':R(0,0,16,16,'#2a2630');for(let y=0;y<16;y+=4){const o=(y/4)%2*4;for(let x=-4;x<16;x+=8)R(x+o+1,y+1,6,2,'#3a3542')}R(0,15,16,1,'#16131a');if(v===1){R(3,6,2,2,'#221e28');R(10,2,2,1,'#221e28')}break;
    case 'k':R(0,0,16,16,'#4a4450');for(let y=0;y<16;y+=8)for(let x=(y/8)%2*4;x<16;x+=8)R(x,y,7,7,'#544e5a');sp(6,['#3a3540','#605a66']);if(v===2){R(4,10,3,1,'#6a3a2a');R(9,4,2,2,'#2a6a3a')}break;
    case 'I':R(0,0,16,16,'#3a3542');for(let x=1;x<16;x+=4)R(x,0,2,16,'#8a8c98');R(0,2,16,2,'#6a6c78');R(0,12,16,2,'#6a6c78');for(let x=1;x<16;x+=4)R(x,0,1,16,'#b0b4c0');break;
    case 'S':R(0,0,16,16,'#2a2630');for(let i=0;i<4;i++){R(1+i,2+i*3,14-i*2,3,['#8a8494','#746e7e','#5e5868','#48424f'][i]);R(1+i,2+i*3,14-i*2,1,'#a8a2b0')}break;
    case 's':R(0,0,16,16,'#e0c890');sp(16,['#d0b478','#ecd8a8','#c8a870']);if(v===1){R(5,9,3,2,'#f0e8e0');R(6,9,1,1,'#c09080')}break;
    case 'w':R(0,0,16,16,'#1e4a8a');R((v*4)%16,3,6,1,'#4a7ec8');R((v*4+9)%16,9,5,1,'#4a7ec8');R((v*4+4)%16,13,4,1,'#3a6ab0');R((v*4+12)%16,6,2,1,'#8ab4e8');break;
    case 'p':R(0,0,16,16,'#1e4a8a');R(0,1,16,14,'#8a6a44');for(let y=1;y<15;y+=4)R(0,y,16,1,'#6a4e30');R(2,0,2,16,'#5a3e24');R(12,0,2,16,'#5a3e24');break;
    case 'b':R(0,0,16,16,'#1e4a8a');R(1,7,14,6,'#7a4a2a');R(2,6,12,2,'#9a6a3a');R(3,13,10,1,'#4a2a1a');R(7,0,1,7,'#5a3a20');R(8,1,5,5,'#e8e0d0');break;
    case 'N':R(0,0,16,16,'#e0c890');R(2,2,1,13,'#6a4a2a');R(13,2,1,13,'#6a4a2a');R(2,2,12,1,'#6a4a2a');for(let y=3;y<12;y+=2)for(let x=3;x<13;x+=2)R(x,y,1,1,'#8a7a5a');R(3,12,10,1,'#4a6a8a');break;
    case 'M':R(0,0,16,16,'#9f9a8c');R(1,6,14,9,'#7a5a3a');R(1,6,14,2,'#9a7a4a');for(let x=0;x<16;x+=4)R(x,1,2,5,'#c8342c');for(let x=2;x<16;x+=4)R(x,1,2,5,'#f0e8d8');R(0,5,16,1,'#8a2a20');R(3,9,3,2,['#e0a92c','#6ab352','#c8342c'][v]);R(9,9,3,2,'#e8c060');break;
    case 'P':R(0,0,16,16,'#9f9a8c');R(4,0,8,16,'#ece5d2');R(4,0,8,2,'#e0a92c');R(4,14,8,2,'#cfc5ab');R(6,2,1,12,'#cfc5ab');R(9,2,1,12,'#cfc5ab');break;
    case 'n':R(0,0,16,16,'#e8eef6');sp(12,['#d0dcea','#ffffff','#c8d4e2']);if(v===1){R(4,9,3,1,'#b8c4d4');R(10,4,2,1,'#b8c4d4')}break;
    case 'v':R(0,0,16,16,'#d4dce6');sp(14,['#b8c2d0','#c8d2de','#a8b2c0']);break;
    case 'Y':R(0,0,16,16,'#e8eef6');R(7,12,2,3,'#4a3020');t.fillStyle='#2a4a3a';t.beginPath();t.moveTo(8,0);t.lineTo(14,12);t.lineTo(2,12);t.fill();R(5,4,6,1,'#ffffff');R(3,8,10,1,'#ffffff');R(7,1,2,1,'#ffffff');R(4,12,8,1,'#1a3a2a');break;
    case 'J':R(0,0,16,16,'#6a5a4a');R(0,0,16,3,'#4a7a3a');R(0,3,16,1,'#3a5a2a');R(2,6,5,4,'#7a6a5a');R(9,10,5,3,'#5a4a3a');R(1,14,14,1,'#4a3a2a');R(11,5,3,1,'#8a7a6a');break;
    case 'G':R(0,0,16,16,'#6a7080');R(0,0,16,3,'#f0f4f8');R(2,5,5,4,'#7a8090');R(9,9,5,4,'#5a6070');R(1,13,14,1,'#4a5060');R(10,5,3,1,'#8a90a0');break;
    case 'q':R(0,0,16,16,'#4a4a32');sp(16,['#3a3a26','#5a5a3c','#2e3a22']);R(r()*10|0,r()*12|0,4,1,'#6a7a4a');break;
    case 'Z':R(0,0,16,16,'#4a4a32');sp(6,['#3a3a26']);R(7,4,2,11,'#3a2e22');R(4,5,4,1,'#3a2e22');R(9,2,1,4,'#3a2e22');R(10,7,4,1,'#3a2e22');R(3,4,1,2,'#3a2e22');R(13,6,1,2,'#3a2e22');break;
    case 'o':R(0,0,16,16,(v%2)?'#d8d0c0':'#c8bca8');R(0,0,16,1,'#b8ac98');R(0,0,1,16,'#b8ac98');sp(4,['#e8e0d0']);break;
    case 'L':R(0,0,16,16,'#8a1a2a');R(1,0,1,16,'#e0a92c');R(14,0,1,16,'#e0a92c');sp(8,['#9a2a3a','#7a1020']);break;
    case 'O':R(0,0,16,16,'#c8bca8');R(3,0,10,16,'#ece5d2');R(3,0,10,2,'#e0a92c');R(3,14,10,2,'#b8ac98');R(5,2,1,12,'#d8d0bc');R(9,2,1,12,'#d8d0bc');R(12,2,1,12,'#c8bca8');break;
    case 'A':R(0,0,16,16,'#c8bca8');R(1,4,14,11,'#f6f0dc');R(1,4,14,2,'#e0a92c');R(1,13,14,2,'#b8a070');R(6,0,4,5,'#e0a92c');R(7,1,2,3,'#fff4c0');break;
    default:R(0,0,16,16,'#000');
  }
}

