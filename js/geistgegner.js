// Sunseal · Geister früherer Helden: Aussehen der vier Siegelträger, Walram als Gegner, Erbstücke (Halle, Gespräche und Ablauf in geister.js)
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach (nach geheimgegner.js, vor monsterbuch.js und elemente.js).
/* Vier Träger des Siegels vor Kael. Gefeiert, aber nie beweint: darum behalten sie ihr Gesicht und finden trotzdem keine Ruhe.
     alrun   die Erste (552), Bergpass         walram   der Reine (712), Irrmoor, der Einzige, der kämpft
     isolde  die Unbeirrte (782), Kessel       rainald  der Treue (806), Nebelwald
   eh<name> ist der blasse Geist, eh<name>w dieselbe Person in ihren wirklichen Farben, für den Augenblick der Wahrheit. */
Object.assign(LK,{
  ehalrun:{hair:'#dfeaf8',hs:'long',hmid:1,fem:1,skin:'#c6d8ee',a:{t:'robe',c:'#6684b2',trim:'#dceeff',sash:'#9ab8dc'},cape:'#4a6694',w:{t:'stab',c:'#8aa4c8',o:'#fff2c0'}},
  ehalrunw:{hair:'#8a5430',hs:'long',hmid:1,fem:1,skin:'#eebc9a',a:{t:'robe',c:'#8a4a34',trim:'#e8d0a0',sash:'#d8a040'},cape:'#5a4a3a',w:{t:'stab',c:'#7a5636',o:'#ffd060'}},
  ehwalram:{hair:'#e6eefa',hs:'short',skin:'#c4d4ea',a:{t:'platte',c:'#aabedc',tab:'#eaf4ff',trim:'#ffffff'},cape:'#7e98c4',legs:'#8298bc',w:{t:'schwert',c:'#eaf6ff',big:1}},
  ehwalramw:{hair:'#9a8a78',hs:'short',skin:'#d8a88a',a:{t:'platte',c:'#a8a498',tab:'#ece4d0',trim:'#d8a838'},cape:'#d8d0c0',legs:'#6a665e',w:{t:'schwert',c:'#c8ccd4',big:1}},
  ehisolde:{hair:'#d4e2f6',hs:'braid',fem:1,skin:'#c8d8ee',a:{t:'platte',c:'#90a8cc',tab:'#5e78a8',trim:'#dcecff'},cape:'#54709e',legs:'#6c86ae'},
  ehisoldew:{hair:'#b8482c',hs:'braid',fem:1,skin:'#f2c6a6',a:{t:'platte',c:'#b0b0b8',tab:'#8a2a34',trim:'#e0a838'},cape:'#6a2430',legs:'#5a5a66'},
  ehrainald:{hair:'#dce8f8',hs:'long',skin:'#c8d8ee',a:{t:'tunic',c:'#7890b8',trim:'#dcecff'},cape:'#5e78a4',legs:'#5a7098',belt:'#a8bcdc',zgm:'ehbolzen'},
  ehrainaldw:{hair:'#c8923c',hs:'long',skin:'#eebe98',a:{t:'tunic',c:'#5a6a48',trim:'#d8c890'},cape:'#8a8a8e',legs:'#5a4838',belt:'#6a4426',zgm:'ehbolzen'},
  ehhartwin:{hair:'#c8c4bc',hs:'bald',beard:'#c8c4bc',skin:'#dca888',a:{t:'leder',c:'#8a7a66'},legs:'#4a443e',w:{t:'hammer',c:'#8a8a92'}}
});
{const g_={ehalrun:{f:'langm',auge:'weich',iris:'#eaf8ff'},ehwalram:{f:'glatt',auge:'schmal',iris:'#ffffff',breit:1,braue:1.2,bart:'spitz'},ehisolde:{f:'zoepfe',auge:'schmal',iris:'#eaf8ff'},ehrainald:{f:'wirr',auge:'rund',iris:'#eaf8ff'}},
  w_={ehalrun:'#6a4a2a',ehwalram:'#5a6a7a',ehisolde:'#3a7a4a',ehrainald:'#5a8a4a'};
  for(const id in g_){NF[id]=g_[id];NF[id+'w']={...g_[id],iris:w_[id]}}NF.ehrainaldw.freck=1;NF.ehalrunw.freck=1;
  NF.ehhartwin={f:'glatze',bart:'voll',auge:'klein',iris:'#5a6a7a',alt:1,breit:1,schuerze:'#c8bca8'}}
for(const id of['ehalrun','ehwalram','ehisolde','ehrainald'])for(const k of[id,id+'w'])nfAnmelden(k);
nfAnmelden('ehhartwin');
Object.assign(PORT,{Alrun:'ehalrun',Walram:'ehwalram',Isolde:'ehisolde',Rainald:'ehrainald','Steinmetz Hartwin':'ehhartwin'});

/* ---------- Walram ---------- */
Object.assign(EN,{ehwalram:{boss:1,real:1,human:1,lvS:1,n:'Walram, der Reine',tn:'Walram, der Reine',look:'ehwalram',hp:980,atk:30,def:14,mag:24,spd:13,xp:420,g:0,
  lines:['Haus für Haus. Tür für Tür.','Ein Befehl hat keine Gesichter.','Ihr zögert. Ich habe nie gezögert.']}});
Object.assign(LORE,{ehwalram:['Walram, der Reine. Er schlug im Jahr 712 die erste Schattenbrut im Irrmoor. Kein Novize, der nicht vor seiner Statue gebetet hätte.',
  'Sein Siegel war ehrlich. Es zeigte ihm Menschen. Er hielt es für kaputt und schlug zu.']});
Object.assign(FAEH,{ehwalram:[
  {gross:1,n:['Haus für Haus','House by House'],a:'alle',mag:1,m:1.55,el:'licht',fx:'saeule',c:['#eaf6ff','#7e98c4'],v:['hebt das Schwert und beginnt zu zählen.','raises his sword and begins to count.']},
  {n:['Sauberer Schnitt','Clean Cut'],a:'hieb',m:1.45,fx:'hieb',c:['#eaf6ff']},
  {n:['Weißes Licht','White Light'],a:'alle',mag:1,m:.8,el:'licht',fx:'saeule',c:['#ffffff','#a8c4ee']},
  {n:['Haltung','Bearing'],a:'selbst',b:['def',2],g:.5,c:['#a8c4ee']},
  {n:['Kalte Stimme','Cold Voice'],a:'stat',alle:1,b:['schwach',2],fx:'nebel',c:['#a8c4ee','#2a3a58']},
  {n:['Die nächste Tür','The Next Door'],a:'hieb',m:.7,mal:3,ph:2,fx:'hieb',c:['#eaf6ff','#ffffff']}]});
for(const f of FAEH.ehwalram){I18N_D[f.n[0]]??=f.n[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}
Object.assign(PHASE,{ehwalram:['Walram hält inne. Dann fängt er mit den Häusern von vorn an.']});
Object.assign(BOSSRUF,{ehwalram:['Es waren Schatten! Sagt, dass es Schatten waren!','Die Tür... sie hat mir die Tür aufgehalten...']});
Object.assign(BA_FARBE,{ehwalram:['#eaf6ff','#26365a']});
wrEN({'Walram, der Reine':'Walram the Pure','Haus für Haus. Tür für Tür.':'House by house. Door by door.','Ein Befehl hat keine Gesichter.':'An order has no faces.','Ihr zögert. Ich habe nie gezögert.':'You hesitate. I never did.',
  'Walram, der Reine. Er schlug im Jahr 712 die erste Schattenbrut im Irrmoor. Kein Novize, der nicht vor seiner Statue gebetet hätte.':'Walram the Pure. In the year 712 he struck down the first brood of shadows in the bog. There is no novice who hasn’t prayed before his statue.',
  'Sein Siegel war ehrlich. Es zeigte ihm Menschen. Er hielt es für kaputt und schlug zu.':'His seal was honest. It showed him people. He decided it was broken, and struck.',
  'Walram hält inne. Dann fängt er mit den Häusern von vorn an.':'Walram pauses. Then he starts over with the first house.','Es waren Schatten! Sagt, dass es Schatten waren!':'They were shadows! Say that they were shadows!','Die Tür... sie hat mir die Tür aufgehalten...':'The door... she held the door open for me...'});

/* ---------- Erbstücke ----------
   Jeder Geist lässt eines da. _h: Kael hat ihn als Helden gefeiert, _w: Kael hat die Wahrheit gesagt. Keines ist klar stärker.
   Die Wirkungen (gfx) stehen in geister.js. */
Object.assign(EQ,{
  ehalrun_h:{n:'Vergoldete Laterne',s:'r',who:FQ_ALLE,mag:5,def:2,gfx:'zu Beginn jedes Kampfes steigt die Zauberkraft der Gruppe für 3 Runden'},
  ehalrun_w:{n:'Alruns Laterne',s:'r',who:FQ_ALLE,mag:4,def:3,gfx:'heilt die ganze Gruppe jede Runde ein wenig'},
  ehwalram_h:{n:'Walrams blanker Handschuh',s:'r',who:FQ_ALLE,atk:6,spd:1,gfx:'der erste Treffer des Trägers in jedem Kampf sitzt doppelt'},
  ehwalram_w:{n:'Walrams offener Handschuh',s:'r',who:FQ_ALLE,atk:3,def:4,gfx:'in der ersten Runde nimmt die Gruppe nur halben Schaden'},
  ehisolde_h:{n:'Isoldes Brusttuch',s:'r',who:FQ_ALLE,atk:3,def:4,fx:'wach'},
  ehisolde_w:{n:'Isoldes letzte Scherbe',s:'r',who:FQ_ALLE,atk:3,mag:3,gfx:'je weniger LP der Träger hat, desto härter trifft er'},
  ehrainald_h:{n:'Rainalds roter Mantel',s:'r',who:FQ_ALLE,def:3,spd:3,gfx:'zu Beginn jedes Kampfes steigt der Angriff der Gruppe für 3 Runden'},
  ehrainald_w:{n:'Rainalds grauer Mantel',s:'r',who:FQ_ALLE,def:7,gfx:'der Träger fängt ein Drittel des Schadens ab, der andere trifft'}
});
for(const k of['ehalrun','ehwalram','ehisolde','ehrainald'])for(const w of['_h','_w'])RZ_NO.add(k+w);
wrEN({'Vergoldete Laterne':'Gilded Lantern','Alruns Laterne':'Alrun’s Lantern','Walrams blanker Handschuh':'Walram’s Polished Gauntlet','Walrams offener Handschuh':'Walram’s Open Gauntlet','Isoldes Brusttuch':'Isolde’s Breast Cloth','Isoldes letzte Scherbe':'Isolde’s Last Shard','Rainalds roter Mantel':'Rainald’s Red Cloak','Rainalds grauer Mantel':'Rainald’s Gray Cloak',
  'zu Beginn jedes Kampfes steigt die Zauberkraft der Gruppe für 3 Runden':'raises the party’s magic for the first 3 rounds of every battle','heilt die ganze Gruppe jede Runde ein wenig':'heals the whole party a little every round',
  'der erste Treffer des Trägers in jedem Kampf sitzt doppelt':'the wearer’s first hit in every battle deals double damage','in der ersten Runde nimmt die Gruppe nur halben Schaden':'the party takes only half damage in the first round',
  'je weniger LP der Träger hat, desto härter trifft er':'the lower the wearer’s HP, the harder they hit','zu Beginn jedes Kampfes steigt der Angriff der Gruppe für 3 Runden':'raises the party’s attack for the first 3 rounds of every battle',
  'der Träger fängt ein Drittel des Schadens ab, der andere trifft':'the wearer absorbs a third of the damage dealt to others'});
