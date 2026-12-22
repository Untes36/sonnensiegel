// Sunseal · Epische Ausrüstung: Werte besonderer Waffen, Rüstungen und Helme und ihr Schmuck auf der Karte
// v.t = Grundform und Verhalten, v.k = eigene Zeichnung, v.glow = Farbe, die in fig() pulsiert. Große Zeichnungen stehen in schmiede.js.
/* ---------- Rüstungen: Verzierungen über der Grundform ---------- */
// v: Karte von vorn/hinten, q: Karte von der Seite. schmiede.js ergänzt h, b, s (Kampffigur) und p (Porträt)
const ERUEST={
 drache:{v(A,a,r){A(0,11,4,3,a.c,1);A(12,11,4,3,a.c,1);A(0,9,1,2,'#e8dcb8');A(15,9,1,2,'#e8dcb8');A(-1,8,1,2,'#fff8e0');A(16,8,1,2,'#fff8e0');if(!r){A(7,13,2,2,a.glow);A(5,15,1,1,adj(a.c,.6));A(10,15,1,1,adj(a.c,.6))}},
  q(A,a){A(5,10,6,3,a.c,1);A(11,8,1,3,'#e8dcb8');A(12,7,1,2,'#fff8e0');A(5,13,1,2,a.glow)}},
 garde:{v(A,a,r){A(1,11,4,3,a.trim,1);A(11,11,4,3,a.trim,1);A(5,11,6,1,'#f6f2ea');if(r)A(3,21,10,2,'#f6f2ea');else{A(7,13,2,3,a.trim);A(6,14,4,1,a.trim);A(7,14,1,1,'#fff4c0')}},
  q(A,a){A(6,10,4,3,a.trim,1);A(6,11,1,1,'#5a2a0a');A(5,14,1,3,a.trim);A(9,20,4,2,'#f6f2ea')}},
 nacht:{v(A,a,r){A(0,11,4,3,a.c,1);A(12,11,4,3,a.c,1);A(-1,10,2,1,'#c8d0e8');A(15,10,2,1,'#c8d0e8');A(1,12,2,1,a.glow);A(13,12,2,1,a.glow);if(!r){A(6,13,1,4,a.glow);A(9,13,1,4,a.glow)}},
  q(A,a){A(6,10,5,3,a.c,1);A(10,9,3,1,'#c8d0e8');A(7,11,2,1,a.glow);A(5,13,1,4,a.glow)}},
 walk:{v(A,a,r){for(const[x,s]of[[2,-1],[13,1]]){A(s<0?-1:12,10,5,1,'#ffffff');A(s<0?0:12,11,4,2,'#d0dcf0');A(s<0?1:12,13,3,1,'#ffffff')}if(r){A(3,13,3,4,'#ffffff');A(10,13,3,4,'#ffffff')}else{A(6,12,4,5,a.tab);A(7,13,2,2,a.glow)}},
  q(A,a){A(6,10,4,3,a.c,1);A(10,9,5,1,'#ffffff');A(10,10,4,2,'#d0dcf0');A(10,12,3,1,'#ffffff');A(5,12,2,5,a.tab)}},
 baer:{v(A,a,r){const f=a.fell;A(0,10,5,5,f,1);A(11,10,5,5,f,1);A(4,11,8,2,f);A(1,11,1,1,adj(f,1.4));A(13,11,1,1,adj(f,1.4));if(r)A(3,12,10,7,f,1);else for(const x of[5,7,9])A(x,13,1,2,'#f4ecd0')},
  q(A,a){A(5,10,7,4,a.fell,1);A(10,12,3,6,a.fell,1);A(6,11,2,1,adj(a.fell,1.4));A(5,14,1,2,'#f4ecd0')}},
 schatten:{v(A,a,r){const t=a.tuch;A(2,11,12,3,t,1);if(r){A(4,13,8,8,t,1);A(5,21,2,2,t);A(9,21,2,1,t)}else{A(4,14,2,1,t);A(10,14,3,2,t);A(7,12,2,1,'#c8ccd8');for(let i=0;i<4;i++)A(5+i,17-i,1,1,'#8a7a9a')}},
  q(A,a){A(5,10,7,3,a.tuch,1);A(9,13,4,7,a.tuch,1);A(6,11,1,1,'#c8ccd8')}},
 phoenix:{v(A,a,r){for(const x of[0,12]){A(x,11,4,3,'#ff8a2a',1);A(x+1,14,1,1,'#e03a1a')}A(-1,9,1,2,'#ffd050');A(16,9,1,2,'#ffd050');for(let x=4;x<12;x+=2){A(x,20,1,3,'#ffd050');A(x+1,21,1,2,'#ff8a2a')}if(!r)A(7,14,2,1,a.glow)},
  q(A,a){A(6,10,4,3,'#ff8a2a',1);A(10,9,2,1,'#ffd050');A(11,8,1,1,'#ffe9a0');for(let x=4;x<12;x+=2)A(x,20,1,3,'#ffd050')}},
 stern:{v(A,a,r){A(1,11,4,2,a.trim,1);A(11,11,4,2,a.trim,1);A(3,9,1,2,a.trim);A(12,9,1,2,a.trim);for(const[x,y]of[[5,15],[10,14],[5,19],[10,20],[8,18]])A(x,y,1,1,a.glow);if(!r)A(7,13,2,2,a.glow)},
  q(A,a){A(6,10,4,2,a.trim,1);A(10,8,1,3,a.trim);for(const[x,y]of[[7,14],[9,17],[6,19],[10,20]])A(x,y,1,1,a.glow)}},
 rabe:{v(A,a,r){const f='#383064',l='#5a5490';A(0,10,5,4,f,1);A(11,10,5,4,f,1);A(-1,12,1,3,f);A(16,12,1,3,f);A(1,11,1,1,l);A(13,11,1,1,l);A(3,14,1,1,l);A(12,14,1,1,l);if(r)A(4,12,8,6,f,1);else A(7,13,2,2,a.glow)},
  q(A,a){A(5,10,7,4,'#383064',1);A(10,13,3,6,'#1e1a30',1);A(6,11,1,1,'#5a5490');A(8,12,1,1,'#5a5490')}}
};
const ERD=(ar,teil,...r)=>{const e=ar&&ERUEST[ar.k];if(e&&e[teil])e[teil](...r)};

/* ---------- Helme und Kopfschmuck ---------- */
const EHELM={
 drache:{v(A,h,r){A(1,1,3,2,'#e8dcb8',1);A(12,1,3,2,'#e8dcb8',1);A(0,-1,2,2,'#fff8e0');A(14,-1,2,2,'#fff8e0');A(7,-1,2,3,h.trim);if(!r){A(5,3,2,1,h.glow);A(9,3,2,1,h.glow)}},
  q(A,h){A(10,0,3,2,'#e8dcb8',1);A(12,-2,2,2,'#fff8e0');A(6,-1,3,1,h.trim);A(6,3,1,1,h.glow);A(3,4,2,1,h.c)}},
 garde:{v(A,h,r){A(6,-3,4,4,h.busch,1);A(7,-3,1,3,adj(h.busch,1.4));if(r)A(7,1,2,7,h.busch,1);A(4,3,8,2,h.trim);for(const x of[4,7,8,11])A(x,2,1,1,h.trim);if(!r)A(7,4,2,1,'#e02038')},
  q(A,h){A(6,-3,6,3,h.busch,1);A(11,-1,3,6,h.busch,1);A(5,3,7,2,h.trim);A(5,2,1,1,h.trim);A(8,2,1,1,h.trim)}},
 nacht:{v(A,h,r){A(7,-3,2,4,'#c8d0e8');A(6,-1,1,2,'#7a84a0');A(9,-1,1,2,'#7a84a0');if(!r){A(5,6,6,4,h.c);A(5,7,6,1,h.glow)}},
  q(A,h){A(7,-2,3,2,'#7a84a0');A(8,-3,2,2,'#c8d0e8');A(4,5,5,4,h.c);A(4,6,4,1,h.glow)}},
 walk:{v(A,h,r){for(const s of[0,1])for(const[d,y,w]of[[0,3,3],[-1,1,3],[-2,-1,3]])A(s?12-d:1+d,y,w,1,'#ffffff'),A(s?12-d:1+d,y+1,w,1,'#b8cae8');A(3,5,10,1,h.trim);if(!r)A(7,3,2,2,h.glow)},
  q(A,h){for(const[x,y]of[[9,3],[10,1],[11,-1],[12,-3]]){A(x,y,3,1,'#ffffff');A(x,y+1,3,1,'#b8cae8')}A(5,4,7,1,h.trim);A(6,2,1,2,h.glow)}},
 stern:{v(A,h){A(4,3,8,2,h.c);A(4,1,1,2,h.c);A(7,-1,2,4,h.c);A(11,1,1,2,h.c);A(6,0,4,1,h.glow);A(4,0,1,1,h.glow);A(11,0,1,1,h.glow)},
  q(A,h){A(5,3,7,2,h.c);A(5,0,1,3,h.c);A(8,1,1,2,h.c);A(11,1,1,2,h.c);A(5,-1,1,1,h.glow);A(5,3,1,1,h.glow)}},
 rabe:{v(A,h,r){A(6,-2,4,2,h.c,1);A(7,-3,2,1,h.c);A(5,1,6,1,h.trim);A(11,-2,1,4,'#4a4478');A(12,-3,1,4,'#5a5490');if(!r)A(7,1,2,1,h.glow)},
  q(A,h){A(6,-2,4,2,h.c,1);A(8,-3,3,1,h.c);A(5,1,6,1,h.trim);A(10,-3,1,4,'#4a4478');A(11,-4,1,4,'#5a5490');A(5,1,1,1,h.glow)}}
};
const EHD=(hv,teil,...r)=>{const e=hv&&EHELM[hv.k];if(e&&e[teil])e[teil](...r)};

/* ---------- Werte ---------- */
const EPISCH={
 falkenspeer:{n:'Falkenspeer',s:'w',who:['cassian'],atk:10,spd:3,p:210,ch:2,v:{t:'speer',k:'falke',c:'#a8d8d0',fx:'#c0fff0'}},
 sturmdreizack:{n:'Sturmdreizack',s:'w',who:['cassian'],atk:17,mag:6,p:480,ch:3,v:{t:'speer',k:'sturm',c:'#b8d8f0',fx:'#7af0ff',glow:'#7af0ff'}},
 wyrmstachel:{n:'Wyrmstachel',s:'w',who:['cassian'],atk:26,spd:1,drop:4,v:{t:'speer',k:'wyrm',c:'#ece2c0',fx:'#9aff5a',glow:'#9aff5a'}},
 letztewache:{n:'Letzte Wache',s:'w',who:['cassian'],atk:28,def:4,p:900,ch:4,v:{t:'speer',k:'ewig',c:'#5a6078',fx:'#ffd878',glow:'#ffd878'}},
 schwarzesonne:{n:'Schwarze Sonne',s:'w',who:['kael'],atk:25,mag:5,p:950,ch:4,v:{t:'klinge',k:'finster',c:'#1a1020',fx:'#ff9a2a',glow:'#ffd060'}},
 himmelsspalter:{n:'Himmelsspalter',s:'w',who:['kael','sigrun','tarek'],atk:23,spd:2,drop:4,v:{t:'klinge',k:'himmel',c:'#58b8f0',fx:'#a8f0ff',glow:'#a8f0ff'}},
 walkuerenschwinge:{n:'Walkürenschwinge',s:'w',who:['sigrun'],atk:25,spd:4,p:850,ch:4,v:{t:'klinge',k:'walk',c:'#e8f0fc',fx:'#d8ecff',glow:'#6ab0ff'}},
 kessellicht:{n:'Licht von Kessel',s:'w',who:['tarek'],atk:27,spd:3,p:800,ch:4,v:{t:'klinge',k:'kessel',c:'#8e96a8',fx:'#ffe9a0',glow:'#ffe9a0'}},
 mondsichel:{n:'Mondsichel',s:'w',who:['serana'],atk:26,spd:4,p:800,ch:4,v:{t:'klinge',k:'sichel',c:'#c8d0f0',fx:'#c89aff',glow:'#c89aff'}},
 vulkanspalter:{n:'Vulkanspalter',s:'w',who:['brann'],atk:28,spd:-1,p:900,ch:4,v:{t:'axt',k:'vulkan',big:1,c:'#3a3038',fx:'#ff6a1a',glow:'#ff6a1a'}},
 phoenixstab:{n:'Phönixstab',s:'w',who:['lyra'],atk:4,mag:24,def:3,p:850,ch:4,v:{t:'stab',k:'phoenix',c:'#8a3a1a',o:'#ff8a2a',fx:'#ffb040',glow:'#ffe9a0'}},
 kometenstab:{n:'Kometenstab',s:'w',who:['ivette'],atk:4,mag:25,p:850,ch:4,v:{t:'stab',k:'komet',c:'#26326e',o:'#8ae0ff',fx:'#8ae0ff',glow:'#d8f8ff'}},
 rabenstab:{n:'Rabenstab',s:'w',who:['morla'],atk:4,mag:25,p:850,ch:4,v:{t:'stab',k:'rabe',c:'#30283c',o:'#b070ff',fx:'#b070ff',glow:'#b070ff'}},
 nachtstahl:{n:'Nachtstahlrüstung',s:'a',who:['kael','cassian','sigrun','tarek'],def:14,spd:1,p:520,ch:3,v:{t:'platte',k:'nacht',c:'#2c3044',trim:'#7a84a0',glow:'#a070ff'}},
 schattenmantel:{n:'Schattenmantel',s:'a',who:['serana'],def:11,spd:3,p:450,ch:3,v:{t:'leder',k:'schatten',c:'#2e2638',tuch:'#4a3468',glow:'#c89aff'}},
 drachenpanzer:{n:'Drachenpanzer',s:'a',who:['kael','brann','cassian'],def:18,atk:2,drop:4,v:{t:'platte',k:'drache',c:'#8a2a24',trim:'#c89a3a',glow:'#ff9a2a'}},
 koenigsgarde:{n:'Rüstung der Königsgarde',s:'a',who:['cassian'],def:17,mag:2,p:750,ch:4,v:{t:'platte',k:'garde',c:'#a02434',trim:'#f0c040',cape:'#8a1a2a'}},
 walkuerenpanzer:{n:'Walkürenpanzer',s:'a',who:['sigrun'],def:15,spd:3,p:720,ch:4,v:{t:'platte',k:'walk',c:'#dfe6f4',trim:'#e0b040',tab:'#34559c',glow:'#6ab0ff'}},
 baerenpanzer:{n:'Bärenfellpanzer',s:'a',who:['brann'],def:17,atk:2,p:700,ch:4,v:{t:'schuppe',k:'baer',c:'#5a4a3e',fell:'#b0a28e'}},
 phoenixgewand:{n:'Phönixgewand',s:'a',who:['lyra'],def:11,mag:7,p:700,ch:4,v:{t:'robe',k:'phoenix',c:'#b8321e',trim:'#ffd050',sash:'#ff8a2a',glow:'#ffe9a0'}},
 sternenrobe:{n:'Sternenrobe',s:'a',who:['ivette'],def:10,mag:8,p:700,ch:4,v:{t:'robe',k:'stern',c:'#1e2a66',trim:'#e0b040',sash:'#5a7ad8',glow:'#fff0a0'}},
 rabenrobe:{n:'Rabenrobe',s:'a',who:['morla'],def:9,mag:9,p:700,ch:4,v:{t:'robe',k:'rabe',c:'#4c3480',trim:'#a0a8c0',sash:'#6a3a9a',glow:'#c89aff'}},
 nachthelm:{n:'Nachtstahlhelm',s:'h',who:['kael','cassian','sigrun','tarek'],def:6,spd:1,p:300,ch:3,v:{t:'helm',k:'nacht',c:'#2c3044',glow:'#a070ff'}},
 drachenhelm:{n:'Drachenhelm',s:'h',who:['kael','brann','cassian'],def:8,atk:2,drop:4,v:{t:'helm',k:'drache',c:'#8a2a24',trim:'#c89a3a',glow:'#ff9a2a'}},
 gardehelm:{n:'Helm der Königsgarde',s:'h',who:['cassian'],def:8,mag:1,p:420,ch:4,v:{t:'helm',k:'garde',c:'#d8dce8',trim:'#f0c040',busch:'#a8202f'}},
 walkuerenhelm:{n:'Walkürenhelm',s:'h',who:['sigrun'],def:6,spd:2,p:380,ch:4,v:{t:'helm',k:'walk',c:'#dfe6f4',trim:'#e0b040',glow:'#6ab0ff'}},
 sternendiadem:{n:'Sternendiadem',s:'h',who:['lyra','ivette'],def:3,mag:6,p:400,ch:4,v:{t:'reif',k:'stern',c:'#e0b040',glow:'#8ae0ff'}},
 rabenhut:{n:'Rabenhut',s:'h',who:['morla'],def:3,mag:7,p:380,ch:4,v:{t:'hut',k:'rabe',c:'#1e1a30',trim:'#a0a8c0',glow:'#c89aff'}}
};
Object.assign(EQ,EPISCH);
Object.assign(I18N_D,{
 'Kopfschutz anzeigen':'Show headgear',
 'Falkenspeer':'Falcon Spear','Sturmdreizack':'Storm Trident','Wyrmstachel':'Wyrm Fang','Letzte Wache':'Last Watch','Schwarze Sonne':'Black Sun','Himmelsspalter':'Skysplitter','Walkürenschwinge':'Valkyrie Wing',
 'Licht von Kessel':'Light of Kessel','Mondsichel':'Crescent Moon','Vulkanspalter':'Volcano Cleaver','Phönixstab':'Phoenix Staff','Kometenstab':'Comet Staff','Rabenstab':'Raven Staff',
 'Nachtstahlrüstung':'Nightsteel Armor','Schattenmantel':'Shadow Cloak','Drachenpanzer':'Dragon Mail','Rüstung der Königsgarde':'Royal Guard Armor','Walkürenpanzer':'Valkyrie Armor','Bärenfellpanzer':'Bearskin Armor',
 'Phönixgewand':'Phoenix Gown','Sternenrobe':'Star Robe','Rabenrobe':'Raven Robe','Nachtstahlhelm':'Nightsteel Helm','Drachenhelm':'Dragon Helm','Helm der Königsgarde':'Royal Guard Helm','Walkürenhelm':'Valkyrie Helm','Sternendiadem':'Star Diadem','Rabenhut':'Raven Hat',
 'Aus den abgeworfenen Schuppen lässt sich noch mehr machen.':'There is still more to be made from the scales it shed.'
});
