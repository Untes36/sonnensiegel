// Sunseal · Nimmertag: Aussehen aller Leute im Tal, der Gegner Adalbert und seine Beute (Ort in nimmertag.js, Geschichte in nimmerstory.js)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach geheimgegner.js, vor monsterbuch.js und elemente.js).

/* ---------- Leute ---------- */
const NM_VAMP={hs:'back',skin:'#dccfda'};
Object.assign(LK,{
  // Isaura ist die Vampirfürstin aus vampir.js, hier stehen nur die anderen
  adalbert:{...NM_VAMP,hair:'#c8c4cc',beard:'#c8c4cc',a:{t:'platte',c:'#5a4a34',tab:'#6a0c20',trim:'#d8a83a'},w:{t:'schwert',c:'#d8c890'},cape:'#2a0610',legs:'#1c1418',boots:'#120c10',vamp:{kragen:'#7a0a20'}},
  nmvinzenz:{...NM_VAMP,hair:'#7a4a30',hs:'short',a:{t:'tunic',c:'#5a6a5c'},belt:'#2a1c18',legs:'#2a2630'},
  nmegmont:{...NM_VAMP,hair:'#1c1820',a:{t:'tunic',c:'#2a2434'},belt:'#a08a4a',legs:'#1a1620',boots:'#0e0a10'},
  nmbalthas:{...NM_VAMP,hair:'#a8a0a8',hs:'short',beard:'#a8a0a8',a:{t:'leder',c:'#3a3448',trim:'#8a7a9a'},w:{t:'speer',c:'#9a94a8'},cape:'#28203a',legs:'#1e1a26',h:{t:'hut',c:'#1e1828'}},
  nmkutscher:{hair:'#1a1620',hs:'short',skin:'#cfc4cc',a:{t:'tunic',c:'#1a1620'},belt:'#8a1028',cape:'#120e18',legs:'#14101a',h:{t:'hut',c:'#100c16'}},
  nmrufina:{hair:'#c8a060',hs:'long',hmid:1,fem:1,skin:'#ecd0bc',a:{t:'robe',c:'#7a3a44',trim:'#e8d8b8'}},
  nmfriede:{hair:'#dcd6d4',hs:'long',hmid:1,fem:1,skin:'#e8ccbc',a:{t:'robe',c:'#4a4464',trim:'#c8b8d8'}},
  nmkaspar:{hair:'#5a4030',hs:'short',beard:'#5a4030',skin:'#e0bca4',a:{t:'tunic',c:'#5a4a3a'},belt:'#2a1c14',legs:'#3a3440'},
  nmjuli:{child:1,hair:'#a86a3a',hs:'long',fem:1,skin:'#f0dcd0',a:{c:'#8a3448'},legs:'#3a3040'},
  nmewald:{hair:'#8a6a40',hs:'short',skin:'#e4c0a8',a:{t:'leder',c:'#6a5238'},belt:'#2a1c14',legs:'#3a3a48'},
  nmjolanda:{hair:'#2a1c18',hs:'long',fem:1,skin:'#ecd4c4',a:{t:'robe',c:'#4a6a7a',trim:'#d8e0d8'},cape:'#38424a'},
  nmbaecker:{hair:'#c0b0a0',hs:'bald',skin:'#ecccb8',a:{t:'tunic',c:'#d8d0c4'},belt:'#8a7a6a',legs:'#5a5260'},
  nmnaeherin:{hair:'#8a3a28',hs:'braid',fem:1,skin:'#f0d4c4',a:{t:'robe',c:'#5a4a7a',trim:'#e0c8a0'}}
});
Object.assign(NF,{
  adalbert:{f:'glatt',bart:'spitz',auge:'schmal',iris:'#e01830',alt:1,kette:'#d8a83a',spott:1},
  nmvinzenz:{f:'wirr',auge:'rund',iris:'#c84a5a',schuerze:'#e8dcd0'},
  nmegmont:{f:'glatt',auge:'schmal',iris:'#c82840',schal:'#e8e0e8'},
  nmbalthas:{f:'langm',bart:'voll',auge:'weich',iris:'#c84050',alt:1,hut:'filz',band:'#8a7a9a'},
  nmkutscher:{f:'glatt',auge:'klein',iris:'#8a90a8',hut:'filz',band:'#8a1028',schal:'#1a1620'},
  nmrufina:{f:'dutt',auge:'klar',iris:'#6a8a9a',schuerze:'#e8dcc8',freck:1},
  nmfriede:{f:'dutt',auge:'weich',iris:'#7a8ab0',alt:2,schal:'#7a3a54'},
  nmkaspar:{f:'wirr',bart:'kurz',auge:'klein',iris:'#6a5a4a',breit:1},
  nmjuli:{f:'zoepfe',auge:'rund',iris:'#7a9a6a',freck:1},
  nmewald:{f:'locken',auge:'rund',iris:'#5a7a5a',breit:1},
  nmjolanda:{f:'offen',auge:'weich',iris:'#5a90b0',schal:'#d8d0b0'},
  nmbaecker:{f:'glatze',auge:'rund',iris:'#6a6a7a',breit:2,schuerze:'#f0ece4'},
  nmnaeherin:{f:'zoepfe',auge:'klar',iris:'#6a9a8a'}
});
const NM_LEUTE=['adalbert','nmvinzenz','nmegmont','nmbalthas','nmkutscher','nmrufina','nmfriede','nmkaspar','nmjuli','nmewald','nmjolanda','nmbaecker','nmnaeherin'];
for(const id of['adalbert','nmvinzenz','nmegmont','nmbalthas'])NF_EXTRA[id]=NF_EXTRA.vampir;
for(const id of NM_LEUTE)nfAnmelden(id);
Object.assign(PORT,{'Isaura':'vampirfuerstin','Adalbert':'adalbert','Vinzenz':'nmvinzenz','Egmont':'nmegmont','Nachtwächter Balthas':'nmbalthas','Kutscher':'nmkutscher','Krämerin Rufina':'nmrufina','Alte Friede':'nmfriede','Holzfäller Kaspar':'nmkaspar','Juli':'nmjuli','Ewald':'nmewald','Jolanda':'nmjolanda','Bäcker Quirin':'nmbaecker','Näherin Walpurga':'nmnaeherin'});

/* ---------- Adalbert ---------- */
Object.assign(EN,{
  adalbert:{boss:1,real:1,lvS:1,n:'Adalbert',tn:'Adalbert',look:'adalbert',hp:1680,atk:34,def:15,mag:26,spd:16,xp:420,g:300,
    lines:['Ich habe den Orden gebaut. Du trägst ihn nur spazieren.','Dreihundert Jahre Geduld. Sie endet heute.','Dein Herz schlägt so laut. Wie unhöflich.']}
});
Object.assign(LORE,{adalbert:['Adalbert der Standhafte, einer der zwölf Stifter. Der Orden feiert ihn jeden Herbst. Dass er noch lebt, steht in keinem Kalender.','Adalbert. Er hat sein Siegel umgedreht, weil ihn die Gesichter seiner Gefallenen bei der Arbeit störten. Er vermisst nichts. Das ist das Schlimmste an ihm.']});
Object.assign(FAEH,{
  adalbert:[{gross:1,n:['Das leere Fenster','The Empty Window'],a:'alle',mag:1,m:1.5,el:'dunkel',fx:'finster',c:['#ff4a5a','#2a0610'],v:['hebt die Hand. Hinter ihm geht ein Kirchenfenster auf, in dem niemand mehr steht.','raises a hand. Behind him, a church window opens with no one left in it.']},
    {n:['Zins und Zinseszins','Compound Interest'],a:'hieb',m:1.3,sauge:.35,fx:'klaue',c:['#c0102a','#ff4a5a']},
    {n:['Stifterklinge','Founder’s Blade'],a:'hieb',m:.82,mal:2,fx:'hieb',c:['#e8d8a0']},
    {n:['Rote Predigt','Red Sermon'],a:'stat',alle:1,b:['schwach',2],fx:'nebel',c:['#8a1028','#2a0610']},
    {n:['Alter Panzer','Old Armor'],a:'selbst',b:['def',2],g:.6,c:['#d8a83a']},
    {n:['Schwingen der Nacht','Wings of Night'],a:'alle',mag:1,m:.7,ph:2,g:2,fx:'finster',c:['#c01c38','#12020a']}]
});
for(const f of FAEH.adalbert){I18N_D[f.n[0]]??=f.n[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}
PHASE.adalbert=['Adalberts Rüstung platzt am Rücken auf. Zwei Schwingen brechen heraus, zerrissen und alt.'];
BOSSRUF.adalbert=['Ohne uns gäbe es kein Licht! Wir haben es erfunden!','Ihr werdet uns wieder brauchen... Ihr braucht immer jemanden...'];
BA_FARBE.adalbert=['#ff4a5a','#2a0610'];

/* ---------- Beute und Geschenke ---------- */
Object.assign(EQ,{
  nmstifterring:{n:'Ring des Stifters',s:'r',who:FQ_ALLE,get atk(){return jeKap(3,4,6)},get mag(){return jeKap(3,4,6)}},
  nmstifterklinge:{n:'Stifterklinge',s:'w',who:['kael'],get atk(){return jeKap(13,17,23)},mag:4,v:{t:'klinge',c:'#d8c890',fx:'#ff6a78',glow:'#c0203a'}},
  nmspieluhr:{n:'Linneas Spieluhr',s:'r',who:FQ_ALLE,def:4,get mag(){return jeKap(4,6,8)}},
  nmphiole:{n:'Balthas’ Phiole',s:'r',who:['kael'],get atk(){return jeKap(4,5,7)},spd:3},
  nmzahn:{n:'Ewalds Halstuch',s:'r',who:['kael'],get atk(){return jeKap(6,8,10)},def:-3},
  nmlaterne:{n:'Jolandas Laterne',s:'r',who:FQ_ALLE,def:5,spd:3}
});
for(const k of['nmstifterring','nmstifterklinge','nmspieluhr','nmphiole','nmzahn','nmlaterne'])RZ_NO.add(k);

wrEN({
 'Nachtwächter Balthas':'Night Watchman Balthas','Kutscher':'Coachman','Krämerin Rufina':'Shopkeeper Rufina','Alte Friede':'Old Friede','Holzfäller Kaspar':'Woodcutter Kaspar','Bäcker Quirin':'Baker Quirin','Näherin Walpurga':'Seamstress Walpurga',
 'Ich habe den Orden gebaut. Du trägst ihn nur spazieren.':'I built the Order. You merely take it for a walk.','Dreihundert Jahre Geduld. Sie endet heute.':'Three hundred years of patience. It ends today.','Dein Herz schlägt so laut. Wie unhöflich.':'Your heart beats so loudly. How rude.',
 'Adalbert der Standhafte, einer der zwölf Stifter. Der Orden feiert ihn jeden Herbst. Dass er noch lebt, steht in keinem Kalender.':'Adalbert the Steadfast, one of the twelve founders. The Order honors him every autumn. No calendar mentions that he is still alive.',
 'Adalbert. Er hat sein Siegel umgedreht, weil ihn die Gesichter seiner Gefallenen bei der Arbeit störten. Er vermisst nichts. Das ist das Schlimmste an ihm.':'Adalbert. He turned his seal around because the faces of his fallen kept him from his work. He misses nothing. That is the worst thing about him.',
 'Adalberts Rüstung platzt am Rücken auf. Zwei Schwingen brechen heraus, zerrissen und alt.':'The back of Adalbert’s armor bursts open. Two wings break free, tattered and old.',
 'Ohne uns gäbe es kein Licht! Wir haben es erfunden!':'Without us there would be no Light! We invented it!','Ihr werdet uns wieder brauchen... Ihr braucht immer jemanden...':'You will need us again... You always need someone...',
 'Ring des Stifters':'Founder’s Ring','Stifterklinge':'Founder’s Blade','Linneas Spieluhr':'Linnea’s Music Box','Balthas’ Phiole':'Balthas’s Vial','Ewalds Halstuch':'Ewald’s Neckerchief','Jolandas Laterne':'Jolanda’s Lantern'
});
