// Sunseal · Eigene Musik für die Fraktionen: Hauptsitze, Imperia und Bruder Benedikt
/* Alle Stücke sind selbst komponiert, in der Notenschrift aus js/klang.js (eine Einheit = eine Achtel).
   wurzelgrund, glashalle   laufen auf den Karten mit demselben Namen
   imperia, benedikt        laufen in Gesprächen (ab dem zweiten Satz, damit kurzes Grüßen die Ortsmusik nicht unterbricht)
   imperiakampf, benediktkampf   laufen im Bosskampf
   Imperias Melodie beginnt immer mit dem Sprung nach oben zum C und dem Halbton zurück. In der Glashalle steckt derselbe Sprung.
   Benedikts Kampfstück ist sein eigenes Gebet in Moll. */
{const alt=mkTracks;mkTracks=function(){
  const T=alt();
  // Wurzelgrund: warm und erdig, D-Dorisch im Sechsertakt. Harfe, Holzflöte, leise Trommel
  let c=chs('Dm:6 C:6 Dm:6 G:6 F:6 C:6 G:6 Dm:6 F:6 C:6 Dm:6 Am:6 G:6 F:6 C:6 Dm:6');
  T.wurzelgrund={bpm:92,loop:1,v:[
    V('lead',{w:'triangle',vol:.14,fx:1,vib:1},sq('D4:1 F4:1 A4:2 G4:1 F4:1 E4:3 G4:2 E4:1 F4:1 A4:1 D5:2 C5:1 A4:1 B4:4 .:2 C5:2 A4:1 F4:2 A4:1 G4:3 E4:2 C4:1 D4:1 G4:1 B4:2 A4:1 G4:1 A4:4 .:2 '
      +'A4:1 C5:1 F5:2 E5:1 C5:1 G5:3 E5:2 C5:1 D5:2 F5:1 E5:1 D5:1 A4:1 C5:4 .:2 B4:2 D5:1 B4:1 A4:1 G4:1 A4:2 C5:1 A4:1 G4:1 F4:1 E4:2 G4:1 E4:2 C4:1 D4:5 .:1')),
    // Zweite Flöte, nur im zweiten Teil
    V('lead',{w:'sine',vol:.07,fx:1},sq('.:48 F4:3 A4:3 E4:3 G4:3 F4:3 A4:3 E4:4 .:2 D4:3 G4:3 F4:3 C4:3 C4:3 G3:3 A3:5 .:1')),
    V('pad',{vol:.012,cut:750,fx:1,slow:1},padV(c)),V('bass',{w:'triangle',vol:.15},bassV(c,'0:3 7:3')),
    V('arp',{w:'triangle',vol:.05,fx:1},arpV(c,'0 2 3 4 3 2',4)),V('drum',{vol:.32},drV('k.....k...k.k.....k.....'))]};
  // Halle unter Kessel: weit, kalt und schön, E-Moll. Gläserne Töne über tiefem Grund
  c=chs('Em:8 C:8 Am:8 B:8 Em:8 F:8 Am:8 B:8 C:8 G:8 Am:8 Em:8 F:8 C:8 B7:8 Em:8');
  T.glashalle={bpm:63,loop:1,v:[
    V('lead',{w:'sine',vol:.13,fx:1,vib:1},sq('E5:2 C6:4 B5:2 G5:8 A5:2 E6:4 C6:2 B5:6 .:2 G5:2 B5:2 E5:4 F5:2 A5:2 C6:4 E5:2 A5:2 C6:2 A5:2 F#5:6 .:2 '
      +'E5:4 G5:2 C6:2 B5:4 D5:4 C5:2 E5:2 A5:4 G5:6 .:2 A5:2 F5:2 C5:4 E5:2 G5:2 C5:4 D#5:4 A5:2 F#5:2 E5:8')),
    V('pad',{vol:.015,cut:600,fx:1,slow:1},padV(c,3)),V('bass',{w:'triangle',vol:.14},bassV(c,'0:8')),
    V('arp',{w:'sine',vol:.034,fx:1},arpV(c,'0 2 4 . 3 . 2 .',5)),V('drum',{vol:.35},drV('w'+'.'.repeat(127)))]};
  // Imperia: ein langsamer, dunkler Walzer in E-Moll
  c=chs('Em:6 C:6 Am:6 B7:6 Em:6 G:6 F:6 B7:6 Am:6 D:6 G:6 C:6 Am:6 Em:6 B7:6 Em:6');
  const im='E4:2 C5:3 B4:1 B4:2 G4:4 A4:2 E5:3 D5:1 D#5:4 .:2 E5:2 C6:3 B5:1 B5:2 G5:2 D5:2 C5:2 A5:3 G5:1 F#5:4 D#5:2 '
    +'E5:2 C5:2 A4:2 F#5:3 E5:1 D5:2 D5:2 B4:2 G4:2 E5:3 D5:1 C5:2 C5:2 A4:2 C5:2 B4:2 G4:2 E5:2 D#5:2 F#5:2 A5:2 E5:5 .:1';
  T.imperia={bpm:112,loop:1,v:[
    V('lead',{w:'triangle',vol:.13,fx:1,vib:1},sq(im)),V('lead',{w:'sine',vol:.025,fx:1},sq(im,12)),
    V('pad',{vol:.015,cut:800,fx:1,slow:1},padV(c,3)),V('bass',{w:'triangle',vol:.16},bassV(c,'0:2 .:4')),
    V('arp',{w:'triangle',vol:.05,fx:1},arpV(c,'. . 1 2 1 2',4))]};
  // Kampf gegen Imperia: derselbe Sprung, jetzt schnell und schneidend
  c=chs('Em:8 C:8 Am:8 B7:8 Em:8 G:8 F:8 B7:8 Am:8 D:8 G:8 C:8 Am:8 Em:8 F:4 B7:4 Em:8');
  const ik='E5:1 E5:1 C6:3 B5:1 G5:2 E5:2 G5:2 B5:2 G5:2 A5:1 A5:1 E6:3 D6:1 C6:2 D#6:3 B5:1 F#5:4 E5:1 E5:1 C6:3 B5:1 G5:2 D6:2 B5:2 G5:2 D5:2 C5:1 C5:1 A5:3 G5:1 F5:2 F#5:2 A5:2 D#5:4 '
    +'E5:3 C5:1 A4:2 C5:2 F#5:3 D5:1 A4:2 D5:2 G5:3 D5:1 B4:2 D5:2 E5:2 G5:2 C6:4 C6:2 B5:1 A5:1 E5:2 A5:2 B5:2 A5:1 G5:1 E5:2 G5:2 A5:2 C6:2 B5:2 D#6:2 E6:6 .:2';
  const it='K.h.S.hkK.k.S.hh';
  T.imperiakampf={bpm:156,loop:1,v:[
    V('lead',{w:'sawtooth',vol:.03,fx:1,vib:1,cut:2600},sq(ik)),V('brass',{vol:.028,cut:1200},sq(ik,-12)),
    V('pad',{vol:.014,cut:1100,fx:1},padV(c)),V('bass',{w:'sawtooth',vol:.075,cut:600},bassV(c,'0 0 12 0 7 0 12 7')),
    V('arp',{w:'sine',vol:.035,fx:1},arpV(c,'0 2 4 2 3 2 1 2',5)),V('drum',{vol:.95},drV('C'+it.slice(1)+it.repeat(6)+'K.S.K.S.SSSSSSSS'+'C'+it.slice(1)+it.repeat(6)+'K.S.S.S.SsSsSSSS'))]};
  // Bruder Benedikt: ein Morgengebet mit Orgel, G-Dur. Zweimal kippt es kurz ins Dunkle
  c=chs('G:8 C:8 D:8 G:8 Em:8 Am:8 D:8 D:8 G:8 C:8 Cm:8 G:8 Eb:8 D:8 Am:4 D:4 G:8');
  T.benedikt={bpm:88,loop:1,v:[
    V('lead',{w:'square',vol:.046,fx:1,cut:1500},sq('G4:3 A4:1 B4:2 D5:2 E5:4 D5:2 C5:2 D5:3 C5:1 A4:4 B4:6 .:2 E5:3 D5:1 B4:2 G4:2 C5:4 B4:2 A4:2 A4:2 B4:2 C5:2 F#5:2 D5:6 .:2 '
      +'G5:3 F#5:1 D5:2 B4:2 E5:4 G5:2 E5:2 Eb5:4 G5:2 Eb5:2 D5:6 .:2 Bb4:3 G4:1 Eb5:4 D5:2 A4:2 F#4:2 A4:2 C5:2 E5:2 D5:2 F#4:2 G4:7 .:1')),
    V('pad',{vol:.026,cut:1100,fx:1},padV(c)),V('bass',{w:'square',vol:.065,cut:420},bassV(c,'0:4 7:4')),
    V('arp',{w:'sine',vol:.04,fx:1},arpV(c,'0 1 2 1',5,2))]};
  // Kampf gegen Benedikt: das Gebet in Moll, als Marsch mit Weihrauchkette
  c=chs('Am:8 Dm:8 E:8 Am:8 F:8 Dm:8 E:8 E:8 Am:8 Dm:8 Bb:8 Am:8 F:8 E:8 Dm:4 E:4 Am:8');
  const bk='A4:3 B4:1 C5:2 E5:2 F5:4 E5:2 D5:2 E5:3 D5:1 B4:4 C5:4 A4:1 B4:1 C5:1 D5:1 F5:3 E5:1 C5:2 A4:2 D5:4 F5:2 A5:2 G#5:3 F5:1 E5:2 D5:2 E5:4 B4:2 E5:2 '
    +'A5:3 G5:1 E5:2 C5:2 F5:4 A5:2 F5:2 D5:2 F5:2 Bb5:3 A5:1 E5:6 .:2 C5:3 A4:1 F5:4 E5:2 B4:2 G#4:2 B4:2 D5:2 F5:2 E5:2 G#5:2 A5:6 .:2';
  const bt='K..kS.k.K..kS.m.';
  T.benediktkampf={bpm:138,loop:1,v:[
    V('lead',{w:'square',vol:.042,fx:1,vib:1,cut:2200},sq(bk)),V('brass',{vol:.03,cut:1200},sq(bk,-12)),
    V('pad',{vol:.02,cut:1400,fx:1},padV(c)),V('bass',{w:'square',vol:.055,cut:520},bassV(c,'0:1 0:1 7:1 0:1 12:1 0:1 7:1 5:1')),
    V('drum',{vol:.95},drV('C'+bt.slice(1)+bt.repeat(6)+'K..kS.k.K.S.SSSS'))]};
  return T;
}}

/* Gespräche: Wer in derselben Szene zum zweiten Mal spricht, bringt sein Stück mit. Es endet mit der Szene oder beim Ortswechsel.
   In der Kathedrale bleibt die Musik des Ortes, dort gehört die Szene Aurelian und der Mondlosen. */
const FM_WER={Imperia:'imperia','Bruder Benedikt':'benedikt'};
let FM=null; // {map, n:{Name: Sätze}, stueck}
{const alt=say;say=function(name,...r){
  const s=FM_WER[name];
  if(s&&S&&S.map!=='dom'){if(!FM||FM.map!==S.map)FM={map:S.map,n:{},stueck:null};
    if((FM.n[name]=(FM.n[name]||0)+1)>=2)FM.stueck=s}
  return alt(name,...r);
}}
{const alt=wantMusic;wantMusic=function(){
  if(FM&&(!S||FM.map!==S.map||(mode==='walk'&&!busy)))FM=null;
  return mode==='walk'&&!BGM&&FM&&FM.stueck||alt();
}}
{const alt=bossMus;bossMus=function(ids){return ids.includes('ignacius')?'imperiakampf':ids.includes('benedikt')?'benediktkampf':alt(ids)}}
