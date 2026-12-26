// Sunseal · Alte Bekannte: Wen Kael verschont oder verraten hat, der taucht später wieder auf, als Helfer oder als Rächer
// Teil der Spieldatei; index.html lädt alle Teile der Reihe nach, die Reihenfolge ist wichtig (nach gildenschluss.js, vor monsterbuch.js und start.js).
/* AB[id]: seite(f) 1 oder 2, sobald die Tat feststeht (1 verschont, 2 verraten oder getötet; beim Fährmann ist gerade das Verschonen der Fehler),
     wo = Karten je Seite, spiel = Szene je Seite. Jede Szene kommt höchstens einmal.
   S.flags['ab_'+id]: 1 als Helfer zurück, 2 Rächer und Kael sind im Guten auseinandergegangen, 3 im Bösen, 4 der Fährmann ist gestoppt.
   S.ab: t = Kämpfe (S.bw), bei denen die Tat zum ersten Mal bemerkt wurde · z = Kämpfe beim letzten Wiedersehen · k, n = Karte und Schritte bis zur Begegnung
   Alte Spielstände: Ihre Taten gelten ab dem ersten Schritt als bemerkt, danach kommen die Leute einer nach dem anderen. */
const AB_NACH=8,AB_PAUSE=6,AB_SCHRITTE=[12,26];// Kämpfe seit der Tat, Kämpfe zwischen zwei Wiedersehen, Schritte auf der Karte
const abSt=id=>(S&&S.flags['ab_'+id])||0;
const abGl=()=>!!S.seal&&!brSeite(),abZw=()=>!abGl();// glaubt Kael noch an den Orden?
const abSiegel=()=>!!S.seal,abKlar=()=>!S.seal;

/* ---------- Aussehen ---------- */
Object.assign(LK,{
  abwanka:{hair:'#7a2a1e',hs:'long',fem:1,skin:'#e8b890',a:{t:'leder',c:'#3a2c2a',trim:'#a08030'},w:{t:'speer',c:'#b8bac4'},h:{t:'hut',c:'#1a1a1a'},cape:'#2a1a3a',legs:'#2c2222'},
  abemmerich:{hair:'#c8a060',hs:'short',skin:'#f0c8a4',a:{t:'tunic',c:'#e4dccc',trim:'#b89a70'},legs:'#6a5a48'},
  abkorbin:{hair:'#d4d0c8',hs:'short',beard:'#d4d0c8',skin:'#dcae8c',a:{t:'tunic',c:'#8a7460',trim:'#d8c8a8'},legs:'#4a4038'},
  abmarit:{hair:'#5a4636',hs:'long',fem:1,skin:'#d8a27c',a:{t:'leder',c:'#3a5a70',trim:'#c8d4dc'},w:{t:'speer',c:'#dce4ea'},legs:'#2c3a48'},
  abfischer:{hair:'#4a3a2c',hs:'short',beard:'#4a3a2c',skin:'#cc9468',a:{t:'tunic',c:'#4a6478',trim:'#a8b8c0'},w:{t:'stock',c:'#7a5c3c'},legs:'#34404a'},
  abhilke:{hair:'#a88458',hs:'long',fem:1,skin:'#ecc4a0',a:{t:'robe',c:'#3c3a4c',trim:'#8a88a0'}},
  abalwine:{hair:'#8a5e3a',hs:'long',fem:1,skin:'#ecc09c',a:{t:'robe',c:'#6a6a3a',trim:'#c8b878'}}
});
Object.assign(NF,{
  abwanka:{f:'pferd',auge:'schmal',iris:'#8a9a5a',hut:'feder',feder:'#a02a2a',band:'#a08030',schal:'#5a2020',freck:1},
  abemmerich:{f:'wirr',auge:'weich',iris:'#6a8ab0',schuerze:'#f0ece0'},
  abkorbin:{f:'glatze',bart:'voll',auge:'weich',iris:'#6a8ab0',alt:2,breit:1,schuerze:'#e8e0d0'},
  abmarit:{f:'dutt',auge:'klar',iris:'#4a8aa0',alt:1,freck:1,schal:'#c8a050'},
  abfischer:{f:'kurz',bart:'voll',auge:'klein',iris:'#4a7a9a',breit:1,hut:'suedwester'},
  abhilke:{f:'offen',auge:'weich',iris:'#6a7a9a',alt:1,hut:'kopftuch',punkt:'#8a88a0'},
  abalwine:{f:'mittel',auge:'weich',iris:'#6a5a3a',alt:1,schuerze:'#d8c890'}
});
for(const id of['abwanka','abemmerich','abkorbin','abmarit','abfischer','abhilke','abalwine'])nfAnmelden(id);
Object.assign(PORT,{'Räuberin Wanka':'abwanka','Alter Bäcker':'abkorbin','Fischerin Marit':'abmarit','Witwe Hilke':'abhilke','Korbmacherin Alwine':'abalwine'});
// Diese Namen haben in ihren ersten Szenen kein Porträt. Es gilt nur hier, sonst stünden sie dort doppelt im Bild.
const AB_PORT={Emmerich:'abemmerich','Vater Lind':'fluechtling','Schwarzer Jost':'jost',Raubritter:'raeuber','Fährmann':'kgfaehr',Eckhart:'kgeckhart',Rosalie:'kgrosalie',Lotte:'smaedchen',Kind:'kind'};
const AB_SCHATTEN=['Emmerich','Vater Lind','Eckhart','Rosalie','Dorte'];// so zeigt sie das Siegel

/* ---------- Andenken ---------- */
Object.assign(EQ,{
  abfeder:{n:'Josts Hutfeder',s:'r',who:FQ_ALLE,atk:3,spd:3},
  abstempel:{n:'Brotstempel von Joris',s:'r',who:FQ_ALLE,def:4,mag:2},
  abvogel:{n:'Holzvogel mit einem Flügel',s:'r',who:FQ_ALLE,mag:4,spd:2},
  abknoten:{n:'Gesas Wurzelknoten',s:'r',who:FQ_ALLE,def:3,mag:3},
  abstiefel:{n:'Arnes Stiefel',s:'r',who:FQ_ALLE,def:2,spd:4},
  abweide:{n:'Rosalies Weidenring',s:'r',who:FQ_ALLE,atk:3,def:3}
});
for(const k of['abfeder','abstempel','abvogel','abknoten','abstiefel','abweide'])RZ_NO.add(k);

/* ---------- Gegner ---------- */
Object.assign(EN,{
  abwanka:{human:1,lvS:1,noEsc:1,n:'Räuberin Wanka',tn:'Räuberin Wanka',look:'abwanka',hp:560,atk:30,def:12,mag:8,spd:16,xp:150,g:90,wk:'natur',lines:['Das ist für den Hut.','Vier Tage! Vier Tage hing er da!','Er hätte dich laufen lassen, Ritter.']},
  abmarit:{human:1,lvS:1,noEsc:1,n:'Fischerin Marit',tn:'Fischerin Marit',look:'abmarit',hp:540,atk:29,def:12,mag:10,spd:13,xp:150,g:0,wk:'blitz',rs:'eis',lines:['Zwei große Betten. Zwei kleine.','Ich habe jeden Abend Licht gemacht!','Der Kleine kann noch nicht einmal schwimmen.']},
  abfischer:{human:1,lvS:1,noEsc:1,n:'Fischer',tn:'Fischer',look:'abfischer',hp:300,atk:24,def:10,mag:4,spd:8,xp:60,g:0,wk:'blitz',rs:'eis',lines:['Marit hat gesagt, wir sollen nur gucken.','Geht weg von unserem Strand!','Hau ruck!']}
});
Object.assign(LORE,{
  abwanka:['Wanka aus der Bande des Schwarzen Jost. Sie lauert Streitern des Lichts auf.','Wanka. Jost hat sie als Kind aus einem Straßengraben gezogen. Seinen Hut hat sie sich vom Wachturm geholt, bei Nacht.'],
  abmarit:['Eine Fischerin, die ihre Harpune gegen den Orden erhebt.','Marit, die Schwester von Vater Lind. Sie hatte vier Betten bezogen, für vier Leute, die nie angekommen sind.'],
  abfischer:['Fischer aus der Möwenbucht, aufgehetzt gegen den Orden.','Zwei Nachbarn von Marit. Sie haben beim Bettenbauen geholfen.']
});
Object.assign(FAEH,{
  abwanka:[{gross:1,n:['Für den Hut','For the Hat'],a:'hieb',m:2.1,fx:'hieb',c:['#ffd0a0','#a02a2a'],v:['zieht sich den Hut tief ins Gesicht.','pulls the hat down low over her face.']},
    {n:['Sand in die Augen','Sand in the Eyes'],a:'wurf',m:.6,st:['blind',.6,2],fx:'staub',c:['#e0c890','#a08850']},
    {n:['Speerfolge','Spear Flurry'],a:'hieb',m:.72,mal:2,fx:'hieb',c:['#e8e0d0']}],
  abmarit:[{gross:1,n:['Harpunenwurf','Harpoon Throw'],a:'hieb',m:2.1,fx:'flut',c:['#dcf0ff','#3a6a8a'],v:['wickelt sich die Leine um den Arm und holt aus.','winds the line around her arm and draws back.']},
    {n:['Netz auswerfen','Cast the Net'],a:'hieb',m:.8,b:['schwach',2],fx:'netz',c:['#c8d4dc']},
    {n:['Salzwasser','Salt Water'],a:'alle',mag:1,m:.7,fx:'flut',c:['#a8d8f0']}],
  abfischer:[{n:['Ruderschlag','Oar Blow'],a:'hieb',m:1.3,fx:'wucht',c:['#c8a878']},
    {n:['Zusammenhalten','Stick Together'],a:'selbst',freunde:1,b:['def',2],g:.5,c:['#a8c8d8']}]
});
for(const id of['abwanka','abmarit','abfischer'])for(const f of FAEH[id]){I18N_D[f.n[0]]??=f.n[1];if(f.v)fRegel('{0} '+f.v[0],'{0} '+f.v[1])}
BA_FARBE.abwanka=['#ffd0a0','#3a1418'];BA_FARBE.abmarit=['#dcf0ff','#12303e'];
for(const id of['abwanka','abmarit'])AU_BLEIBT.add(id);

/* ---------- Texte ---------- */
const abHat=id=>()=>has(id),abOhne=id=>()=>!has(id);
szNeu({
 /* Der Schwarze Jost */
 abJost1:[['','Drei Männer in verbeulten Rüstungen treten aus dem hohen Gras. Sie haben auf jemanden mit guter Ausrüstung gewartet.','Three men in dented armor step out of the tall grass. They have been waiting for someone with good gear.'],
  ['Raubritter','Zweihundert Gold für die Rüstung. Den Inhalt können wir wegwerfen.','Two hundred gold for the armor. What’s inside we can throw away.'],
  ['','Da pfeift jemand. Auf einem Stein am Wegrand sitzt ein Mann mit Federhut und isst einen Apfel.','Someone whistles. On a stone by the road sits a man in a feathered hat, eating an apple.'],
  ['Schwarzer Jost','Falsche Straße, Jungs. Das hier ist meine. Und {der|die} da steht unter meinem Schutz.','Wrong road, boys. This one’s mine. And {he|she} is under my protection.'],
  ['K','Jost. Ich habe gesagt, du sollst dich hier nie wieder blicken lassen.','Jost. I told you never to show your face here again.'],
  ['Schwarzer Jost','Hast du. Und ich habe gesagt, ich vergesse dir das nicht. Einer von uns hat Wort gehalten.','You did. And I told you I wouldn’t forget it. One of us kept his word.']],
 abJost1n:[['','Die Raubritter humpeln davon. Jost isst seinen Apfel zu Ende.','The robber knights limp away. Jost finishes his apple.'],
  ['','Dann zählt er Brann zwanzig Goldstücke in die Hand, jedes einzeln.','Then he counts twenty gold pieces into Brann’s hand, one by one.',abHat('brann')],
  ['Brann','Das sind einundzwanzig.','That’s twenty-one.',abHat('brann')],
  ['Schwarzer Jost','Zinsen.','Interest.',abHat('brann')],
  ['Schwarzer Jost','Die zwanzig Gold für Brann gebe ich ihm selbst. Er soll dabei mein Gesicht sehen.','Brann’s twenty gold I’ll give him myself. I want him to see my face when I do.',abOhne('brann')],
  ['Schwarzer Jost','Da, wo die Leute aus Weidenau hin sind, fehlt einer, der Fallen stellen kann. Ich gehe morgen los. Das bleibt unter uns.','Where the people of Weidenau went, they could use someone who can set traps. I’m leaving tomorrow. Keep that to yourself.'],
  ['K','Zu den Schatten? Du gehst freiwillig zu den Schatten?','To the shadows? You’re going to the shadows of your own free will?',abGl],
  ['Schwarzer Jost','Ich gehe zu Leuten, die mein Brot gegessen haben.','I’m going to people who have eaten my bread.',abGl],
  ['K','Sag ihnen... Nein. Sag ihnen nichts von mir.','Tell them... No. Don’t tell them anything about me.',abZw],
  ['Schwarzer Jost','Ich sage ihnen, dass du mich hast laufen lassen. Den Rest wissen sie.','I’ll tell them you let me go. They know the rest.',abZw]],
 abJost2:[['','Mitten auf dem Weg steckt ein Speer im Boden. An ihm hängt ein schwarzer Hut mit einer roten Feder.','A spear is planted in the middle of the road. From it hangs a black hat with a red feather.'],
  ['Brann','Das ist Josts Hut.','That’s Jost’s hat.',abHat('brann')],
  ['Räuberin Wanka','Ihr erkennt den Hut. Gut. Dann muss ich nichts erklären.','You recognize the hat. Good. Then I don’t have to explain.'],
  ['Räuberin Wanka','Vier Tage hing er am Wachturm. Ich lag die ganze Zeit unten im Graben und habe die Krähen verscheucht.','He hung from the watchtower for four days. I was down in the ditch the whole time, scaring off the crows.'],
  ['K','Er war ein Räuber. Er hat bekommen, was das Gesetz verlangt.','He was a robber. He got what the law demands.',abGl],
  ['K','Ich habe ihn dorthin geschickt. Das weiß ich.','I sent him there. I know that.',abZw],
  ['Räuberin Wanka','Er hat geraubt, ja. Und wer nichts hatte, bekam ein Brot. Wie viele Brote habt Ihr verteilt?','He robbed people, yes. And anyone who had nothing got a loaf of bread. How many loaves have you handed out?']],
 abJost2n:[['','Wanka liegt im Staub. Sie hält den Hut fest, nicht den Speer.','Wanka lies in the dust. She is holding on to the hat, not the spear.'],
  ['Räuberin Wanka','Mach schon. Oder ruf deinen Turm. Da ist jetzt ein Haken frei.','Go on, then. Or call your tower. They’ve got a free hook now.']],
 abJost2g:[['K','Nimm den Hut. Und geh.','Take the hat. And go.'],
  ['Räuberin Wanka','Das ist alles? Kein Gebet? Keine Predigt?','That’s it? No prayer? No sermon?'],
  ['K','Das ist alles.','That’s it.'],
  ['Räuberin Wanka','„Geh.“ Mehr hättest du bei Jost auch nicht sagen müssen.','“Go.” That’s all you would have had to say to Jost.'],
  ['','Sie setzt den Hut auf. Er ist ihr zu groß.','She puts on the hat. It’s too big for her.']],
 abJost2s:[['','Kael schlägt zu. Der Hut rollt über den Weg, bis er im Graben liegen bleibt.','Kael strikes. The hat rolls across the road and comes to rest in the ditch.'],
  ['K','Jetzt ist der Grenzweg sicher.','Now the Border Road is safe.',abGl],
  ['K','Beim zweiten Mal hätte ich es besser wissen müssen.','The second time, I should have known better.',abZw],
  ['','Am nächsten Morgen steckt wieder ein Speer am Wegrand. Diesmal hängen zwei Bänder daran.','The next morning, a spear stands by the road again. This time, two ribbons hang from it.']],

 /* Emmerich und sein Vater */
 abEmm1:[['','Am Strand raucht ein kleiner Ofen aus Lehm. Davor kniet ein Schatten. Er ist weiß bis zu den Ellbogen.','A little clay oven is smoking on the beach. A shadow kneels in front of it, white up to the elbows.',abSiegel],
  ['','Am Strand raucht ein kleiner Ofen aus Lehm. Davor kniet ein junger Mann mit Mehl bis zu den Ellbogen.','A little clay oven is smoking on the beach. A young man kneels in front of it, covered in flour up to the elbows.',abKlar],
  ['Emmerich','Kael! Nicht erschrecken. Das ist nur Mehl.','Kael! Don’t be alarmed. It’s only flour.'],
  ['Emmerich','Ich backe jetzt. Das erste Brot war Kohle, das zweite war Stein. Mein Bruder hat immer gesagt, man muss dem Teig zuhören.','I bake now. The first loaf was charcoal, the second was stone. My brother always said you have to listen to the dough.'],
  ['K','Das Siegel sagt, du bist verloren.','The seal says you are lost.',abGl],
  ['Emmerich','Das hat es über ihn auch gesagt.','It said that about him, too.',abGl],
  ['K','Es riecht gut.','It smells good.',abZw],
  ['Emmerich','Wirklich? Heute zum ersten Mal.','Really? That’s a first.',abZw],
  ['Emmerich','Er hieß Joris. Das habe ich dir damals nicht gesagt. Joris. Er hat Brot gebacken und falsch gesungen.','His name was Joris. I never told you that. Joris. He baked bread and sang off-key.'],
  ['','Er drückt Kael ein Brot in die Hand. Es ist auf einer Seite verbrannt. Es schmeckt besser als alles, was es in der Burg gibt.','He presses a loaf into Kael’s hands. It’s burnt on one side. It tastes better than anything they serve at the castle.']],
 abEmm2:[['','Ein alter Mann sitzt am Wegrand. Neben ihm steht ein Korb mit einem Tuch darüber. Es riecht nach frischem Brot.','An old man is sitting by the road. Beside him stands a basket with a cloth over it. It smells of fresh bread.'],
  ['Alter Bäcker','{Ritter|Ritterin} Kael? Ich hatte gehofft, dass Ihr hier vorbeikommt. Bitte, esst. Es kostet nichts.','{Sir|Lady} Kael? I was hoping you’d come this way. Please, eat. It’s free.'],
  ['K','Das ist freundlich. Kennen wir uns?','That’s kind of you. Do we know each other?'],
  ['Alter Bäcker','Ihr kanntet meinen Sohn.','You knew my son.'],
  ['Nox','*knurrt das Brot an*','*growls at the bread*',abHat('wolf')],
  ['Lyra','Kael. Seine Hände zittern.','Kael. His hands are shaking.',abHat('lyra')]],
 abEmm2a:[['','Kael beißt hinein. Es schmeckt nach Kümmel und nach etwas Bitterem.','Kael takes a bite. It tastes of caraway and of something bitter.'],
  ['','Der alte Mann zählt leise mit. Bei fünf schlägt er Kael das Brot aus der Hand.','The old man counts under his breath. At five, he knocks the bread out of Kael’s hand.'],
  ['Alter Bäcker','Ausspucken! Spuckt es aus! Hier, trinkt das. Alles!','Spit it out! Spit it out! Here, drink this. All of it!']],
 abEmm2b:[['K','Esst Ihr denn gar nichts davon?','Aren’t you having any yourself?'],
  ['','Der alte Mann sieht das Brot an. Dann lässt er es fallen und tritt darauf, bis nur noch Krümel im Dreck liegen.','The old man looks at the bread. Then he drops it and stamps on it until there is nothing left but crumbs in the dirt.']],
 abEmm2n:[['Alter Bäcker','Ich kann es nicht. Ich backe seit vierzig Jahren, und von meinem Brot ist nie jemand krank geworden.','I can’t do it. I’ve been baking for forty years, and my bread has never made anyone sick.'],
  ['Alter Bäcker','Ich hatte zwei Söhne. Joris hat im Nebelwald für die gebacken, die nichts hatten. Emmerich trug Eure Sonne.','I had two sons. Joris baked for the people in the Misty Wood who had nothing. Emmerich wore your sun.'],
  ['Alter Bäcker','Der eine hat den anderen getötet, ohne ihn zu erkennen. Und den, der übrig war, habt Ihr zum Henker gebracht.','One killed the other without recognizing him. And the one who was left, you took to the hangman.'],
  ['K','Er ist desertiert. Das Gesetz...','He deserted. The law...',abGl],
  ['Alter Bäcker','Ja. Das Gesetz. Das hat mir auch einen Brief geschickt.','Yes. The law. It sent me a letter, too.',abGl],
  ['K','Ich habe ihn zurückgebracht. Das kann ich nicht wiedergutmachen.','I took him back. I can’t make up for that.',abZw],
  ['Alter Bäcker','Nein. Das könnt Ihr nicht.','No. You can’t.',abZw],
  ['','Er wischt sich die Hände an der Schürze ab, immer wieder. Dann geht er. Den Korb lässt er stehen.','He wipes his hands on his apron, over and over. Then he leaves. The basket stays behind.']],
 abEmm2s:[['K','Gift. Haltet ihn fest!','Poison. Hold him!'],
  ['','Eine Streife führt den alten Mann ab. Er bittet darum, dass jemand in seiner Backstube das Feuer ausmacht.','A patrol leads the old man away. He asks if someone could put out the fire in his bakery.'],
  ['K','Er hat es zugegeben. Dann ist es gerecht.','He confessed. So it’s just.'],
  ['Lyra','Er hat dir nichts getan, Kael. Er hat nur daran gedacht.','He didn’t do anything to you, Kael. He only thought about it.',abHat('lyra')]],

 /* Familie Lind */
 abLind1:[['','Am Strand flicken vier Schatten ein Netz. Eine Frau sitzt mitten unter ihnen und singt, sehr laut und sehr falsch.','Four shadows are mending a net on the beach. A woman sits right among them, singing very loudly and very badly.',abSiegel],
  ['','Am Strand flickt eine Familie ein Netz. Eine Frau singt dazu, sehr laut und sehr falsch.','A family is mending a net on the beach. A woman is singing along, very loudly and very badly.',abKlar],
  ['Vater Lind','Marit, das ist {er|sie}! {Der Ritter|Die Ritterin} vom Posten!','Marit, that’s {him|her}! The knight from the checkpoint!'],
  ['Fischerin Marit','Ihr seid kleiner, als er erzählt hat.','You’re smaller than he made you sound.'],
  ['Vater Lind','Hier schlafen wir nachts durch. Alle vier. Wir hatten fast vergessen, dass das geht.','Here, we sleep through the night. All four of us. We’d almost forgotten that was possible.'],
  ['','Das kleinste Kind kommt angelaufen und hält Kael einen Holzvogel hin. Er hat nur einen Flügel.','The smallest child comes running and holds out a wooden bird to Kael. It has only one wing.'],
  ['Kind','Den anderen mach ich noch.','I’m still working on the other one.'],
  ['K','Ein Schatten hat mir ein Spielzeug geschenkt.','A shadow just gave me a toy.',abGl],
  ['Lyra','Dann sag Danke, Kael.','Then say thank you, Kael.',()=>abGl()&&has('lyra')],
  ['K','Danke. Ich passe gut darauf auf.','Thank you. I’ll take good care of it.',abZw]],
 abLind2:[['','Eine Frau steht bis zu den Knien in der Brandung, eine Harpune in der Hand. Sie sieht nicht aufs Meer. Sie sieht auf den Weg.','A woman stands knee-deep in the surf with a harpoon in her hand. She isn’t watching the sea. She’s watching the road.'],
  ['Fischerin Marit','Ich habe vier Betten gemacht. Zwei große, zwei kleine. Ich mache sie jeden Morgen neu.','I made four beds. Two big ones, two small ones. I make them again every morning.'],
  ['K','Wer seid Ihr?','Who are you?'],
  ['Fischerin Marit','Linds Schwester. Die an der Küste. Bei mir sind sie nie angekommen.','Lind’s sister. The one on the coast. They never made it to my house.'],
  ['K','Das waren Schatten. Ich habe sie mit eigenen Augen gesehen.','Those were shadows. I saw them with my own eyes.',abGl],
  ['Fischerin Marit','Der Kleine hat Angst vor Möwen. Habt Ihr je von einem Schatten gehört, der Angst vor Möwen hat?','The little one is afraid of seagulls. Have you ever heard of a shadow that’s afraid of seagulls?',abGl],
  ['K','Ich habe sie ausgeliefert. Heute weiß ich, was das war.','I handed them over. Today I know what that was.',abZw],
  ['Fischerin Marit','Schön für Euch. Sie sitzen immer noch da unten.','Good for you. They’re still sitting down there.',abZw],
  ['','Zwei Fischer legen ihre Netze weg und stellen sich neben sie.','Two fishermen put down their nets and come to stand beside her.']],
 abLind2n:[['','Die Harpune zerbricht. Marit setzt sich in den nassen Sand.','The harpoon breaks. Marit sits down in the wet sand.'],
  ['Fischerin Marit','Sagt mir wenigstens, ob sie zusammen sind. In einer Zelle.','At least tell me if they’re together. In one cell.']],
 abLind2g:[['','Kael schreibt drei Zeilen auf die Rückseite eines Befehls und drückt das Sonnensiegel darunter.','Kael writes three lines on the back of an order and presses the Sun Seal beneath them.',abSiegel],
  ['','Kael schreibt drei Zeilen auf die Rückseite eines alten Befehls. Der Abdruck des Siegels ist noch darauf. Er reicht.','Kael writes three lines on the back of an old order. It still bears the imprint of the seal. That will do.',abKlar],
  ['K','Zeigt das am Kerker. Man wird Euch vier Leute geben.','Show this at the dungeon. They will hand over four people.'],
  ['Fischerin Marit','Da stehen ihre Namen. Ihr habt sie Euch gemerkt.','Their names are on it. You remembered them.'],
  ['K','Es ist nur Papier.','It’s only paper.'],
  ['','Marit läuft los, ohne die Schuhe zu holen.','Marit starts running. She doesn’t stop for her shoes.']],
 abLind2s:[['','Als die Streife kommt, ist Marit schon aufgestanden. „Dieselbe Zelle“, sagt sie. „Bitte.“','By the time the patrol arrives, Marit is already on her feet. “The same cell,” she says. “Please.”',abSiegel],
  ['','Kael geht. Hinter {ihm|ihr} fegt Marit den Sand von vier Türschwellen, die es gar nicht gibt.','Kael walks away. Behind {him|her}, Marit goes on looking at the road.',abKlar],
  ['K','Wenigstens sind sie jetzt zusammen.','At least they’re together now.',abSiegel]],

 /* Witwe Gesa und Lotte */
 abGesa1:[['','Auf einem Baumstamm am Weg sitzt die Witwe Gesa und knotet Wurzeln. Sie sieht nicht auf.','Widow Gesa is sitting on a log by the road, knotting roots. She doesn’t look up.'],
  ['Witwe Gesa','Bleibt stehen, {Ritter|Ritterin}. Hinter der Biegung warten drei Männer vom Orden. Auf Euch, nicht auf mich.','Stop there, {sir knight|my lady}. Three men of the Order are waiting around the bend. For you, not for me.'],
  ['K','Woher wisst Ihr das?','How do you know?'],
  ['Witwe Gesa','Sie haben mich nach dem Weg gefragt. Eine alte Frau sieht sich niemand richtig an.','They asked me for directions. No one ever looks twice at an old woman.'],
  ['Witwe Gesa','Der Inquisitor hat Euch die Lüge nicht geglaubt. Die, mit der Ihr mich gerettet habt.','The inquisitor didn’t believe your lie. The one you saved me with.',()=>S.flags.gesaV===2],
  ['Witwe Gesa','Der Inquisitor, den Ihr fortgejagt habt, hat Freunde mitgebracht.','The inquisitor you chased off has brought friends.',()=>S.flags.gesaV===3],
  ['Witwe Gesa','Ich habe ihnen einen anderen Weg gezeigt. Er führt durch meine Wurzeln.','I showed them another way. It leads through my roots.']],
 abGesa1n:[['','Einer der Männer hängt noch mit beiden Stiefeln in den Wurzeln. Gesa zieht den Knoten fester.','One of the men is still caught in the roots by both boots. Gesa pulls the knot tighter.'],
  ['Witwe Gesa','Ihr habt damals für mich gelogen. Heute habe ich für Euch gelogen. Es ist gar nicht so schwer.','You lied for me once. Today I lied for you. It isn’t all that hard.',()=>S.flags.gesaV===2],
  ['Witwe Gesa','Ihr habt mir eine ruhige Nacht geschenkt. Ich habe gut geschlafen. Das wollte ich Euch noch sagen.','You gave me one quiet night. I slept well. I wanted to tell you that.',()=>S.flags.gesaV===3],
  ['K','Das waren Männer des Ordens. Warum habe ich nicht gezögert?','Those were men of the Order. Why didn’t I hesitate?',abGl]],
 abGesa2:[['','Etwas trifft Kael an der Schulter. Ein Stein, nicht größer als eine Walnuss.','Something hits Kael on the shoulder. A stone, no bigger than a walnut.'],
  ['','Da steht Lotte. Sie hat noch einen zweiten in der Hand.','There stands Lotte. She has a second one in her hand.'],
  ['Lotte','Du hast gesagt, Gesa ist ein Schatten.','You said Gesa was a shadow.'],
  ['K','Das war sie auch. Das Siegel irrt sich nicht.','She was. The seal is never wrong.',abGl],
  ['Lotte','Sie hatte Sommersprossen auf der Nase! Schatten haben gar keine Nase!','She had freckles on her nose! Shadows don’t even have noses!',abGl],
  ['K','Das war falsch, Lotte. Ich habe mich geirrt.','That wasn’t true, Lotte. I was wrong.',abZw],
  ['Lotte','Dann hol sie zurück.','Then bring her back.',abZw],
  ['Lotte','Ich stelle ihr jeden Abend Milch vor den Stall. Und jeden Morgen ist sie sauer.','Every evening I put milk outside the barn for her. And every morning it’s gone sour.']],
 abGesa2g:[['','Kael bleibt stehen. Lotte holt aus. Dann lässt sie den Stein fallen.','Kael doesn’t move. Lotte draws back her arm. Then she drops the stone.'],
  ['Lotte','Du musst dich doch wehren! Dann wäre es leichter.','You’re supposed to fight back! It’d be easier then.'],
  ['K','Zeig mir, wo die Milch steht.','Show me where you put the milk.'],
  ['','Abends steht ein frischer Krug vor dem leeren Stall. Diesmal hat Kael ihn getragen.','That evening, a fresh jug stands outside the empty barn. This time, Kael carried it.']],
 abGesa2s:[['K','Das Licht nimmt nur die Bösen fort, Lotte. Du musst keine Angst haben.','The Light only takes away the wicked, Lotte. You don’t have to be afraid.',abSiegel],
  ['Lotte','Und wenn du mich durch das Ding ansiehst? Was bin ich dann?','And if you look at me through that thing? What am I then?',abSiegel],
  ['','Kael sieht über sie hinweg. Es dauert einen Moment zu lang.','Kael looks past her. It takes a moment too long.',abSiegel],
  ['','Kael geht weiter. Der zweite Stein fliegt nicht. Das ist schlimmer.','Kael walks on. The second stone never comes. That is worse.',abKlar]],

 /* Der Fährmann */
 abFaehr1:[['','Am Wegrand steht ein Karren mit einer Laterne. Daneben stehen Stiefel, ordentlich in einer Reihe.','A cart with a lantern stands by the road. Beside it are boots, neatly lined up in a row.'],
  ['Fährmann','{Herr Ritter|Frau Ritterin}! Welche Freude. Ich fahre jetzt über Land. Auf dem Wasser hat man mich zu oft erkannt.','{Sir knight|My lady}! What a pleasure. I travel by land now. On the water, too many people recognized me.'],
  ['K','Du hast mir versprochen, dass du aufhörst.','You promised me you’d stop.'],
  ['Fährmann','Im Moor habe ich aufgehört. Vom Rest war nie die Rede.','I did stop, in the bog. Nobody said anything about anywhere else.'],
  ['Fährmann','Und Ihr seid mir eine große Hilfe! „{Ein Ritter|Eine Ritterin} mit dem Sonnensiegel hat mich geprüft und gehen lassen.“ Da steigen sie sofort ein.','And you’ve been such a help! “A knight with the Sun Seal looked me over and let me go.” They climb right in.'],
  ['','Kael zählt die Stiefel. Es sind neunzehn Paar.','Kael counts the boots. There are nineteen pairs.'],
  ['Brann','Neunzehn. Damals waren es elf.','Nineteen. Back then it was eleven.',abHat('brann')]],
 abFaehr1n:[['Fährmann','Gnade! Es waren schlechte...','Mercy! Times were...'],['K','Schlechte Zeiten. Ich weiß.','Hard. I know.']],
 abFaehr1g:[['','Rudgers Leute holen ihn ab. Der Hauptmann stellt keine Fragen. Er zählt nur die Stiefel.','Rudger’s men come to get him. The captain asks no questions. He only counts the boots.']],
 abFaehr1s:[['','Kael schlägt zu. Die Laterne geht aus.','Kael strikes. The lantern goes out.']],
 abFaehr1e:[['','Kael schlägt das Monsterbuch auf und macht acht neue Striche. Daneben schreibt {er|sie}, wer den Mann hat gehen lassen.','Kael opens the Monster Book and makes eight new marks. Beside them, {he|she} writes down who let the man go.'],
  ['Lyra','Du wolltest gnädig sein. Das war nicht falsch.','You wanted to show mercy. That wasn’t wrong.',abHat('lyra')],
  ['K','Für acht Leute schon.','For eight people it was.']],
 abFaehr2:[['','Eine Frau wartet am Weg. Sie hat ein Paar Stiefel unter dem Arm, frisch geputzt.','A woman is waiting by the road. She has a pair of boots under her arm, freshly polished.'],
  ['Witwe Hilke','Ihr seid {der Ritter, der|die Ritterin, die} den Fährmann gefunden hat.','You’re the knight who found the Ferryman.'],
  ['Witwe Hilke','Der Siebte war mein Mann. Arne. Ich habe seine Stiefel an der Sohle erkannt. Die habe ich selbst genagelt.','The seventh was my husband. Arne. I knew his boots by the soles. I nailed them myself.'],
  ['Witwe Hilke','Ich bin jeden Abend ans Moor gegangen und habe gerufen. Jetzt kann ich damit aufhören.','Every evening I went to the bog and called for him. Now I can stop.'],
  ['K','Das Licht hat den Mörder gefunden.','The Light found the murderer.',abGl],
  ['Witwe Hilke','Nein. Das wart Ihr.','No. That was you.',abGl],
  ['K','Es tut mir leid, dass ich nicht früher da war.','I’m sorry I didn’t get there sooner.',abZw],
  ['Witwe Hilke','Ihr wart da. Das ist mehr, als die anderen von sich sagen können.','You got there. That’s more than the others can say.',abZw],
  ['Witwe Hilke','Nehmt sie. Arne ist gern gelaufen, und sie sind noch gut.','Take them. Arne loved to walk, and they’ve got plenty of wear left in them.']],

 /* Eckhart, Rosalie und Alwine */
 abSack1:[['','Zwischen den Bäumen steht der lange Schatten mit dem Sack. Der Sack ist leer. Ein kleiner Schatten hüpft um ihn herum von Wurzel zu Wurzel.','Among the trees stands the tall shadow with the sack. The sack is empty. A small shadow is hopping around him from root to root.',abSiegel],
  ['','Zwischen den Bäumen steht ein großer Mann mit Weidenzweigen im Haar. Ein Mädchen hüpft um ihn herum von Wurzel zu Wurzel.','Among the trees stands a tall man with willow twigs in his hair. A girl is hopping around him from root to root.',abKlar],
  ['Eckhart','Ich wollte weglaufen. Rosalie hat gesagt, bei Euch müssen wir das nicht.','I wanted to run. Rosalie said we don’t have to, not from you.'],
  ['Rosalie','Ich hab damals durch ein Loch im Sack geguckt. Du hast ganz lange überlegt.','I was peeking through a hole in the sack that time. You had to think for ages.'],
  ['K','Das Kind aus dem Schlafsaal. Es lacht. Bei einem Ungeheuer.','The child from the dormitory. It’s laughing. With a monster.',abGl],
  ['Ivette','Ja. Seltsam, nicht wahr?','Yes. Strange, isn’t it?',()=>abGl()&&has('ivette')],
  ['K','Und ich hätte fast falsch überlegt.','And I almost got it wrong.',abZw],
  ['Rosalie','Papa hat dir einen Korb gemacht. Den Boden hab ich geflochten. Der Boden ist das Wichtigste.','Papa made you a basket. I wove the bottom. The bottom is the most important part.']],
 abSack2:[['','Eine Frau hält jeden an, der vorbeikommt. Sie hat einen Korb am Arm und eine Zeichnung in der Hand.','A woman is stopping everyone who passes. She has a basket on her arm and a drawing in her hand.'],
  ['Korbmacherin Alwine','Verzeiht. Ich suche meinen Mann. Sehr groß, und immer Weidenzweige im Haar, weil er nie in den Spiegel sieht.','Excuse me. I’m looking for my husband. Very tall, and always with willow twigs in his hair, because he never looks in the mirror.'],
  ['Korbmacherin Alwine','Er wollte unsere Tochter Rosalie nach Hause holen. Mit dem großen Sack, damit sie unterwegs nicht friert.','He went to bring our daughter Rosalie home. With the big sack, so she wouldn’t get cold on the way.'],
  ['','Den Mann auf der Zeichnung hat Kael nie gesehen. Den Sack schon.','Kael has never seen the man in the drawing. The sack is another matter.']],
 abSack2g:[['K','Ich habe ihn getötet.','I killed him.'],
  ['','Sie sagt lange nichts. Sie faltet die Zeichnung zusammen, immer kleiner, bis es nicht mehr geht.','She says nothing for a long time. She folds the drawing, smaller and smaller, until it won’t fold anymore.'],
  ['Korbmacherin Alwine','Und Rosalie?','And Rosalie?'],
  ['K','In der Kathedrale. Ich habe sie zurückgebracht.','In the cathedral. I took her back.'],
  ['Korbmacherin Alwine','Dann holt Ihr sie jetzt wieder heraus. Ihr kennt ja den Weg.','Then you’ll get her out again. You know the way.'],
  ['','Zwei Nächte später fehlt im Schlafsaal ein Kind. Im Bericht steht, der Sackmann sei zurück.','Two nights later, a child is missing from the dormitory. The report says the Sack Man is back.']],
 abSack2s:[['K','Ich habe niemanden gesehen.','I haven’t seen anyone.'],
  ['Korbmacherin Alwine','Danke trotzdem. Ihr seid heute der erste Mensch, der stehen geblieben ist.','Thank you all the same. You’re the first person who has stopped today.'],
  ['','Sie wartet schon auf den Nächsten. Kael hört sie noch lange fragen.','She is already waiting for the next one. Kael can hear her asking for a long time.']],

 /* Dorte */
 abDorte1:[['','Über einem Feuer am Weg dampft ein Kessel. Dahinter rührt ein hoher, dürrer Schatten. Auf seiner Schürze ist ein Apfel gestickt.','A pot is steaming over a fire by the road. Behind it, a tall, gaunt shadow is stirring. An apple is embroidered on its apron.',abSiegel],
  ['','Über einem Feuer am Weg dampft ein Kessel. Dahinter steht Dorte und rührt.','A pot is steaming over a fire by the road. Behind it stands Dorte, stirring.',abKlar],
  ['Dorte','Setzt Euch. Es gibt Apfelsuppe. Sie schmeckt besser, als sie klingt.','Sit down. There’s apple soup. It tastes better than it sounds.'],
  ['K','Ich habe dich laufen lassen. Warum läufst du nicht?','I let you go. Why aren’t you running?',abGl],
  ['Dorte','Mit einem vollen Kessel läuft es sich schlecht.','It’s hard to run with a full pot.',abGl],
  ['K','Für wen ist die Suppe?','Who is the soup for?',abZw],
  ['Dorte','Für alle, die vorbeikommen. Heute seid Ihr das.','For anyone who comes by. Today, that’s you.',abZw],
  ['','Es gibt für jeden eine Schüssel. Dorte schreibt etwas auf eine kleine Schiefertafel.','There’s a bowl for everyone. Dorte writes something on a little slate.'],
  ['K','Was schreibst du da?','What are you writing?'],
  ['Dorte','Was Ihr mir schuldet. Ich habe Zeit.','What you owe me. I’m in no hurry.']],

 /* Vor dem Ende */
 abNacht:[['','Kael zählt, wer heute nicht mehr irgendwo an einem Feuer sitzt. {Er|Sie} braucht dafür beide Hände.','Kael counts the people who aren’t sitting by a fire anywhere tonight. It takes both hands.']],
 abDomLeer:[['','Am Portal steht sonst niemand. Kael hatte kurz hingesehen.','No one else is standing at the portal. Kael had glanced over, just for a moment.']],
 abDom:[['','Am Portal stehen Leute, die nichts miteinander zu tun haben. Außer Kael.','At the portal stand people who have nothing in common. Except Kael.']],
 abDomEnde:[['','Sie geben Kael, was sie dabeihaben. Es ist nicht viel. Es reicht.','They give Kael what they have with them. It isn’t much. It’s enough.']],
 abDomViele:[['','Dann läuten sie die große Glocke. Die Wache rechts vom Altar rennt los, um nachzusehen.','Then they ring the great bell. The guards to the right of the altar run off to see what’s going on.']]
});
wrEN({
 'Räuberin Wanka':'Wanka the Robber','Alter Bäcker':'Old Baker','Fischerin Marit':'Marit the Fisherwoman','Witwe Hilke':'Widow Hilke','Korbmacherin Alwine':'Alwine the Basket Maker','Fischer':'Fisherman',
 'Josts Hutfeder':'Jost’s Hat Feather','Brotstempel von Joris':'Joris’s Bread Stamp','Holzvogel mit einem Flügel':'One-Winged Wooden Bird','Gesas Wurzelknoten':'Gesa’s Root Knot','Arnes Stiefel':'Arne’s Boots','Rosalies Weidenring':'Rosalie’s Willow Ring',
 'Das ist für den Hut.':'This is for the hat.','Vier Tage! Vier Tage hing er da!':'Four days! He hung there for four days!','Er hätte dich laufen lassen, Ritter.':'He would have let you go, knight.',
 'Zwei große Betten. Zwei kleine.':'Two big beds. Two small ones.','Ich habe jeden Abend Licht gemacht!':'I lit a lamp every night!','Der Kleine kann noch nicht einmal schwimmen.':'The little one can’t even swim yet.',
 'Marit hat gesagt, wir sollen nur gucken.':'Marit said we were just going to look.','Geht weg von unserem Strand!':'Get off our beach!','Hau ruck!':'Heave-ho!',
 'Wanka aus der Bande des Schwarzen Jost. Sie lauert Streitern des Lichts auf.':'Wanka, of Black Jost’s gang. She ambushes champions of the Light.',
 'Wanka. Jost hat sie als Kind aus einem Straßengraben gezogen. Seinen Hut hat sie sich vom Wachturm geholt, bei Nacht.':'Wanka. Jost pulled her out of a ditch when she was a child. She fetched his hat from the watchtower, at night.',
 'Eine Fischerin, die ihre Harpune gegen den Orden erhebt.':'A fisherwoman who raises her harpoon against the Order.',
 'Marit, die Schwester von Vater Lind. Sie hatte vier Betten bezogen, für vier Leute, die nie angekommen sind.':'Marit, Father Lind’s sister. She had made up four beds for four people who never arrived.',
 'Fischer aus der Möwenbucht, aufgehetzt gegen den Orden.':'Fishermen from Gull Bay, stirred up against the Order.','Zwei Nachbarn von Marit. Sie haben beim Bettenbauen geholfen.':'Two of Marit’s neighbors. They helped build the beds.',
 'Die Raubritter gehen auf Kael los!':'The robber knights go for Kael!','Wanka zieht den Speer aus dem Boden!':'Wanka pulls the spear out of the ground!','Marit hebt die Harpune!':'Marit raises her harpoon!','Drei Männer des Ordens stolpern aus dem Gebüsch!':'Three men of the Order stumble out of the bushes!','Der Fährmann greift nach dem Ruder!':'The Ferryman reaches for his oar!',
 'Jost pfeift. Aus dem Gras fliegen Steine und Sand!':'Jost whistles. Stones and sand fly out of the grass!','Gesas Wurzeln ziehen sich zusammen!':'Gesa’s roots pull tight!',
 'Was tut Kael mit Wanka?':'What does Kael do with Wanka?','Wanka gehen lassen':'Let Wanka go','Wanka töten':'Kill Wanka',
 'Der alte Mann hält Kael das Brot mit beiden Händen hin.':'The old man holds the bread out to Kael with both hands.','Abbeißen':'Take a bite','Das Brot nicht anrühren':'Don’t touch the bread','Ihn festnehmen lassen':'Have him arrested',
 'Marit wartet auf eine Antwort.':'Marit is waiting for an answer.','Einen Freibrief schreiben':'Write a letter of release','Sie dem Orden übergeben':'Hand her over to the Order','Weggehen':'Walk away',
 'Lotte hält den zweiten Stein fest.':'Lotte clutches the second stone.','Stehen bleiben':'Stand still','Ihr vom Licht erzählen':'Tell her about the Light',
 'Was geschieht mit dem Fährmann?':'What happens to the Ferryman?','Dem Wachturm übergeben':'Hand him over to the watchtower','Zuschlagen':'Strike',
 'Die Frau sieht Kael an.':'The woman looks at Kael.','„Ich habe ihn getötet.“':'“I killed him.”','„Ich habe niemanden gesehen.“':'“I haven’t seen anyone.”',
 'Das wird jemand nicht vergessen.':'Someone will not forget this.','Alle sind satt und erholt.':'Everyone is fed and rested.',
 'Alte Bekannte':'Old Acquaintances','Alte Rechnungen':'Old Scores',
 'Leute, die ich habe gehen lassen, kommen zurück. Nicht, um sich zu rächen. Sie bringen Brot. Das ist verdächtig.':'People I let go are coming back. Not for revenge. They bring bread. That is suspicious.',
 'Leute, die ich habe gehen lassen, kommen zurück und helfen mir. Kein Befehl hat mir je so viel eingebracht wie die, die ich nicht befolgt habe.':'People I let go are coming back to help me. No order ever did me as much good as the ones I didn’t follow.',
 'Ich habe wenige gehen lassen. Fast alle sind zurückgekommen, um Danke zu sagen. Bei den anderen kann niemand mehr kommen.':'I let only a few go. Almost all of them came back to say thank you. As for the others, there is no one left to come.',
 'Jemand hat auf mich gewartet, um mir zu sagen, was ich getan habe. Ich habe das Richtige getan. Ich habe es ihm auch erklärt.':'Someone was waiting for me, to tell me what I had done. I did the right thing. I explained that to them, too.',
 'Jeder, den ich ausgeliefert habe, hat jemanden, der ihn vermisst. Daran habe ich beim Unterschreiben nie gedacht.':'Everyone I handed over has someone who misses them. I never thought of that when I signed.',
 'Sie kamen mit Speeren und Steinen und vergiftetem Brot. Ich an ihrer Stelle hätte nicht so lange gewartet.':'They came with spears and stones and poisoned bread. In their place, I wouldn’t have waited so long.'
});
Object.assign(RISS_K,{
 abjost:'Ein Wort. Mehr hätte es nicht gebraucht.',abemm:'Joris und Emmerich. Zwei Brüder. Das Siegel hat mir keinen von beiden gezeigt.',ablind:'Der Kleine hat Angst vor Möwen. Schatten haben keine Angst vor Möwen.',
 abgesa:'Milch vor einer leeren Tür. Und ich habe unterschrieben, dass dort nie jemand war.',absack:'Er hat den Sack mitgenommen, damit sie nicht friert.'});
wrEN({
 'Ein Wort. Mehr hätte es nicht gebraucht.':'One word. That’s all it would have taken.','Joris und Emmerich. Zwei Brüder. Das Siegel hat mir keinen von beiden gezeigt.':'Joris and Emmerich. Two brothers. The seal didn’t show me either of them.',
 'Der Kleine hat Angst vor Möwen. Schatten haben keine Angst vor Möwen.':'The little one is afraid of seagulls. Shadows aren’t afraid of seagulls.','Milch vor einer leeren Tür. Und ich habe unterschrieben, dass dort nie jemand war.':'Milk outside an empty door. And it was my word that emptied it.',
 'Er hat den Sack mitgenommen, damit sie nicht friert.':'He brought the sack so she wouldn’t be cold.'});

/* ---------- Hilfe im Kampf: gleich zu Beginn, noch vor der ersten Runde ---------- */
let AB_HILFE=null;
{const alt=gKampfStart;gKampfStart=async function(){
  await alt();const h=AB_HILFE;AB_HILFE=null;if(!h||!B)return;
  sfx('hit');shake(4,260);
  for(const e of aliveEn()){const[x,y]=eC(e);burst(x,y,20,h.c,{vmax:90});setBuf(e,h.b,3);hurt(e,Math.max(1,Math.round(e.mhp*h.k)),1)}
  updPanel();await bmsg(h.t,1300)}}
async function abKampf(ids,o,hilfe){AB_HILFE=hilfe||null;try{return await battle(ids,{noFlee:1,...o})==='win'}finally{AB_HILFE=null}}

/* ---------- Die Begegnungen ---------- */
const abEnde=(id,n)=>{S.flags['ab_'+id]=n;save()};
const abGib=(o,gold=0)=>{for(const k in o)S.items[k]=(S.items[k]||0)+o[k];S.gold+=gold;sfx('ok');
  toast(gT('Erhalten')+': '+[...Object.entries(o).map(([k,n])=>`${gT(IT[k].n)} ×${n}`),gold?`${gold} Gold`:''].filter(Boolean).join(', '))};
const AB={
 jost:{seite:f=>f.jostFrei?1:f.jostOrden?2:0,wo:{1:['feld'],2:['feld']},spiel:{
  1:async()=>{await sz('abJost1');
    if(!await abKampf(['raeuber','raeuber','raeuber'],{intro:'Die Raubritter gehen auf Kael los!'},{t:'Jost pfeift. Aus dem Gras fliegen Steine und Sand!',b:'schwach',k:.25,c:['#e0c890','#a08850','#ffffff']}))return;
    await sz('abJost1n');abEnde('jost',1);await gainGear('abfeder','Erhalten')},
  2:async()=>{await sz('abJost2');
    if(!await abKampf(['abwanka','raeuber'],{music:'trauer',intro:'Wanka zieht den Speer aus dem Boden!'}))return;
    await sz('abJost2n');const gut=await ask('Was tut Kael mit Wanka?',['Wanka gehen lassen','Wanka töten'])!==1;
    await sz(gut?'abJost2g':'abJost2s');abEnde('jost',gut?2:3);if(gut)await addRiss('abjost');else abGib({},150)}}},
 emm:{seite:f=>fq('o2')>=2?f.desert===2?1:f.desert===1&&fq('o2')===3?2:0:0,wo:{1:['bucht'],2:['feld','wald','pass','klamm']},spiel:{
  1:async()=>{await sz('abEmm1');healAll();abGib({trank:3});abEnde('emm',1);await gainGear('abstempel','Erhalten');await addRiss('abemm')},
  2:async()=>{await sz('abEmm2');
    const r=await ask('Der alte Mann hält Kael das Brot mit beiden Händen hin.',['Abbeißen','Das Brot nicht anrühren'].concat(abGl()?['Ihn festnehmen lassen']:[]));
    if(r===2){await sz('abEmm2s');abEnde('emm',3);return abGib({},150)}
    if(r===0){sfx('hit');const k=S.party[0];k.hp=Math.max(1,Math.round(k.hp*.35))}
    await sz(r===0?'abEmm2a':'abEmm2b');await sz('abEmm2n');abEnde('emm',2);await addRiss('abemm')}}},
 lind:{seite:f=>fq('k2')>=2?f.fam===3?2:f.fam?1:0:0,wo:{1:['bucht'],2:['bucht']},spiel:{
  1:async()=>{await sz('abLind1');abGib({trank:2});abEnde('lind',1);await gainGear('abvogel','Erhalten');await addRiss('ablind')},
  2:async()=>{await sz('abLind2');
    if(!await abKampf(['abmarit','abfischer','abfischer'],{music:'trauer',intro:'Marit hebt die Harpune!'}))return;
    await sz('abLind2n');const gut=await ask('Marit wartet auf eine Antwort.',['Einen Freibrief schreiben',S.seal?'Sie dem Orden übergeben':'Weggehen'])!==1;
    await sz(gut?'abLind2g':'abLind2s');abEnde('lind',gut?2:3);if(gut)await addRiss('ablind');else if(S.seal)abGib({},150)}}},
 gesa:{seite:f=>f.gesaV>1?1:f.gesaV===1?2:0,wo:{1:['feld','wald','moor','klamm'],2:['dorf']},spiel:{
  1:async()=>{await sz('abGesa1');
    if(!await abKampf(['inquis','ritter','ritter'],{music:'orden',intro:'Drei Männer des Ordens stolpern aus dem Gebüsch!'},{t:'Gesas Wurzeln ziehen sich zusammen!',b:'lahm',k:.2,c:['#8a6a3a','#6aa04a','#d8ff9a']}))return;
    await sz('abGesa1n');abEnde('gesa',1);await gainGear('abknoten','Erhalten')},
  2:async()=>{await sz('abGesa2');
    const gut=await ask('Lotte hält den zweiten Stein fest.',['Stehen bleiben',S.seal?'Ihr vom Licht erzählen':'Weitergehen'])!==1;
    await sz(gut?'abGesa2g':'abGesa2s');abEnde('gesa',gut?2:3);if(gut)await addRiss('abgesa')}}},
 faehr:{seite:()=>({2:2,3:1,4:2})[kgSt('kgfaehr')]||0,wo:{1:['feld','pass','klamm'],2:['moor','feld']},spiel:{
  1:async()=>{await sz('abFaehr1');
    if(!await abKampf(['kgfaehr'],{boss:1,intro:'Der Fährmann greift nach dem Ruder!'}))return;
    await sz('abFaehr1n');const r=await ask('Was geschieht mit dem Fährmann?',['Dem Wachturm übergeben','Zuschlagen']);
    await sz(r===1?'abFaehr1s':'abFaehr1g');await sz('abFaehr1e');abEnde('faehr',4);abGib({aether:2})},
  2:async()=>{await sz('abFaehr2');abEnde('faehr',1);await gainGear('abstiefel','Erhalten')}}},
 sack:{seite:()=>({2:2,3:1,4:2})[kgSt('kgsack')]||0,wo:{1:['wald','garten','klamm'],2:['wald','garten','feld']},spiel:{
  1:async()=>{await sz('abSack1');abGib({trank:3,aether:1});abEnde('sack',1);await gainGear('abweide','Erhalten');await addRiss('absack')},
  2:async()=>{await sz('abSack2');
    const gut=await ask('Die Frau sieht Kael an.',['„Ich habe ihn getötet.“','„Ich habe niemanden gesehen.“'])!==1;
    await sz(gut?'abSack2g':'abSack2s');abEnde('sack',gut?2:3);if(gut)await addRiss('absack')}}},
 dorte:{seite:f=>f.auEnde&&f.auDorte===3?1:0,wo:{1:['klamm','feld','wald']},spiel:{
  1:async()=>{await sz('abDorte1');healAll();sfx('heal');toast('Alle sind satt und erholt.');abGib({trank:2,aether:1});abEnde('dorte',1)}}}
};
async function abSpiel(id){
  const s=AB[id].seite(S.flags),alt={},neu=[];
  for(const n in AB_PORT){alt[n]=PORT[n];PORT[n]=AB_PORT[n]}
  for(const n of AB_SCHATTEN)if(!SHADOW_NAMES.has(n)){SHADOW_NAMES.add(n);neu.push(n)}
  try{await AB[id].spiel[s]()}
  finally{for(const n in alt)if(alt[n]===undefined)delete PORT[n];else PORT[n]=alt[n];for(const n of neu)SHADOW_NAMES.delete(n);
    if(S&&S.ab){S.ab.z=S.bw||0;delete S.ab.k}
    if(S&&typeof zbSt==='function')zbSt().n=Math.max(zbSt().n||0,80)}
}

/* ---------- Wann jemand auftaucht ---------- */
// Mit Siegel ab Kapitel 3, nicht während des Aufstands. Ohne Siegel auf dem Weg nach Aurenhall.
const abFrei=()=>waNormal()&&mode==='walk'&&S.chap>=3&&!auAktiv()&&!S.flags.endA&&!S.flags.lichtWeg&&(!S.flags.endB||!!S.flags.route)&&(!S.flags.route||!!S.flags.endB);
// Merkt sich neue Taten. Beim allerersten Mal (alter Spielstand) ohne Hinweis.
function abMerken(){
  const erst=!S.ab,a=S.ab=S.ab||{t:{},z:-AB_PAUSE};
  for(const id in AB)if(a.t[id]==null&&AB[id].seite(S.flags)){a.t[id]=S.bw||0;if(!erst)setTimeout(()=>toast('Das wird jemand nicht vergessen.'),1200)}
  return a}
function abWer(){
  if(!abFrei())return null;const a=abMerken(),bw=S.bw||0;if(bw-a.z<AB_PAUSE)return null;
  return Object.keys(AB).filter(id=>{const s=AB[id].seite(S.flags);return s&&!abSt(id)&&bw-a.t[id]>=AB_NACH&&AB[id].wo[s].includes(S.map)}).sort((x,y)=>a.t[x]-a.t[y])[0]||null}
{const alt=onStep;onStep=async function(){
  const karte=S.map,vor=S.steps,bw=S.bw,r=await alt();
  if(!S||r||mode!=='walk'||S.map!==karte||S.steps<vor||S.bw!==bw||!waNormal())return r;// gerade gekämpft oder den Ort gewechselt
  const a=abMerken();if(S.si&&S.si.w||S.rw&&S.rw.w||typeof zbRuhe==='function'&&zbRuhe())return r;// Jäger oder eine zufällige Begegnung sind schon dran
  const id=abWer();if(!id)return r;
  if(a.k!==karte){a.k=karte;a.n=rwZahl(AB_SCHRITTE)}
  if(--a.n>0)return r;
  await abSpiel(id);return true}}

/* ---------- Vor dem Ende: Wer steht am Portal? ---------- */
const abDa=()=>Object.keys(AB).filter(id=>abSt(id)===1||abSt(id)===2);
const AB_DOM={
 jost:{1:['Schwarzer Jost','Ich kann keine Kirchen leiden. Aber die Schlösser hier sind lächerlich.','I can’t stand churches. But the locks in here are a joke.'],2:['Räuberin Wanka','Glaub nicht, dass wir Freunde sind. Ich will nur sehen, wie du mal bei den Richtigen zuschlägst.','Don’t think we’re friends. I just want to see you hit the right people for once.']},
 emm:{1:['Emmerich','Ich habe Brot dabei. Und mein altes Schwert. Das Brot ist besser.','I’ve brought bread. And my old sword. The bread is better.'],2:['Alter Bäcker','Dieses hier könnt Ihr essen. Ich habe vorher selbst abgebissen.','You can eat this one. I took the first bite myself.']},
 lind:{1:['Vater Lind','Marit wartet mit dem Boot. Für alle, die danach schnell fort müssen.','Marit is waiting with the boat. For anyone who has to leave in a hurry afterwards.'],2:['Fischerin Marit','Sie sind zu Hause. Alle vier. Der Kleine schreit die Möwen an.','They’re home. All four of them. The little one yells at the seagulls.']},
 gesa:{1:['Witwe Gesa','Ich bin alt und sehe harmlos aus. Fragt die Wache links. Die sucht noch ihre Schlüssel.','I’m old and I look harmless. Ask the guard on the left. He’s still looking for his keys.'],2:['Lotte','Ich hab Milch mitgebracht. Für Gesa. Wenn du sie findest.','I brought milk. For Gesa. If you find her.']},
 faehr:{1:['Witwe Hilke','Ihr tragt sie ja gar nicht zum Putzen. Gut so.','I see you’ve been getting some use out of those boots. Good.']},
 sack:{1:['Eckhart','In den Sack passen drei Kinder. Vier, wenn sie sich mögen. Wo ist der Schlafsaal?','Three children fit in the sack. Four, if they like each other. Where’s the dormitory?'],2:['Korbmacherin Alwine','Rosalie ist in Sicherheit. Jetzt holen wir die anderen.','Rosalie is safe. Now we’ll get the others.']},
 dorte:{1:['Dorte','Ihr könnt heute nicht verlieren. Ihr schuldet mir noch Geld.','You can’t lose today. You still owe me money.']}
};
for(const id in AB_DOM)for(const s in AB_DOM[id]){const[,d,e]=AB_DOM[id][s];wrEN({[d]:e})}
async function abDom(){
  const da=abDa(),f=S.flags;
  if(!da.length)return Object.keys(AB).some(id=>abSt(id)===3)?sz('abDomLeer'):undefined;
  const alt={};for(const n in AB_PORT){alt[n]=PORT[n];PORT[n]=AB_PORT[n]}
  try{await sz('abDom');for(const id of da){const z=AB_DOM[id][abSt(id)];await say(z[0],z[1])}}
  finally{for(const n in alt)if(alt[n]===undefined)delete PORT[n];else PORT[n]=alt[n]}
  await sz('abDomEnde');healAll();abGib({trank:da.length,...(da.length>1?{aether:da.length>>1}:{})});
  // Kommen vier oder mehr, bleibt Kael ein Kampf am Altar erspart
  if(da.length>=4&&!f.df4){await sz('abDomViele');f.df4=1}
  save();
}
{const alt=domHelfer;domHelfer=async function(){
  if(S.flags.domHilfe)return alt();
  await alt();
  if(S.flags.wulfhartW===1)await Nar('Draußen heult ein alter Wolf. Dann ruft Wulfhart den Rittern auf dem Platz zu, dass hier heute niemand mehr hineingeht.');
  await abDom()}}
{const alt=vorNacht;vorNacht=async function(){await alt();if(Object.keys(AB).filter(id=>abSt(id)===3).length>=2)await sz('abNacht')}}
wrEN({'Draußen heult ein alter Wolf. Dann ruft Wulfhart den Rittern auf dem Platz zu, dass hier heute niemand mehr hineingeht.':'Outside, an old wolf howls. Then Wulfhart calls to the knights on the square that no one else is going in today.'});

/* ---------- Tagebuch und Abspann ---------- */
TB.push({k:'abgut',w:f=>Object.keys(AB).some(id=>f['ab_'+id]===1),n:'Alte Bekannte',t:[
  'Leute, die ich habe gehen lassen, kommen zurück. Nicht, um sich zu rächen. Sie bringen Brot. Das ist verdächtig.',
  'Leute, die ich habe gehen lassen, kommen zurück und helfen mir. Kein Befehl hat mir je so viel eingebracht wie die, die ich nicht befolgt habe.',
  'Ich habe wenige gehen lassen. Fast alle sind zurückgekommen, um Danke zu sagen. Bei den anderen kann niemand mehr kommen.']},
 {k:'abschlecht',w:f=>Object.keys(AB).some(id=>f['ab_'+id]===2||f['ab_'+id]===3),n:'Alte Rechnungen',t:[
  'Jemand hat auf mich gewartet, um mir zu sagen, was ich getan habe. Ich habe das Richtige getan. Ich habe es ihm auch erklärt.',
  'Jeder, den ich ausgeliefert habe, hat jemanden, der ihn vermisst. Daran habe ich beim Unterschreiben nie gedacht.',
  'Sie kamen mit Speeren und Steinen und vergiftetem Brot. Ich an ihrer Stelle hätte nicht so lange gewartet.']});
const AB_TAFEL={
 jost:{1:{n:'Jost',ton:'abend',bg:['wald'],p:[['feuer',160]],f:[['jost',110,'idle']],t:['Jost stellt jetzt Fallen für Leute, die sich verstecken müssen. Wer Hunger hat, bekommt Brot. Wer würfeln will, verliert.','Jost now sets traps for people who have to hide. Anyone who is hungry gets bread. Anyone who wants to play dice loses.']},
  2:{n:'Der Hut',ton:'tag',bg:['huegel'],p:[['wegweiser',180]],f:[['abwanka',110,'idle']],t:['Auf dem Grenzweg verlangt eine Frau mit einem zu großen Hut Wegzoll. Wer kein Geld hat, bekommt ein Brot.','On the Border Road, a woman in a hat that is too big for her collects a toll. Anyone without money gets a loaf of bread.']},
  3:{n:'Der Hut',ton:'winter',bg:['huegel'],p:[['graeber',150,{n:2,namen:0}]],f:[],t:['Am Grenzweg stehen zwei Gräber ohne Namen. An jedem hängt ein rotes Band. Jemand erneuert sie jedes Jahr.','Two graves without names stand by the Border Road. A red ribbon hangs from each. Someone replaces them every year.']}},
 emm:{1:{n:'Emmerich',ton:'morgen',bg:['meer'],p:[['haus',180]],f:[['abemmerich',110,'idle']],t:['Emmerich backt in der Möwenbucht. Über dem Ofen steht „Joris“. Er singt beim Kneten, und er singt falsch, mit Absicht.','Emmerich bakes in Gull Bay. Above the oven it says “Joris”. He sings as he kneads, and he sings off-key, on purpose.']},
  2:{n:'Zwei Söhne',ton:'morgen',p:[['haus',180]],f:[['abkorbin',110,'idle']],t:['Der alte Bäcker backt jeden Tag zwei Brote mehr, als er verkauft. Er legt sie vor die Tür. Abends sind sie weg.','Every day, the old baker bakes two loaves more than he sells. He leaves them outside the door. By evening they are gone.']},
  3:{n:'Zwei Söhne',ton:'nacht',p:[['haus',160]],f:[],t:['In einer Gasse von Aurenhall steht eine kalte Backstube. Der Orden hat sie dreimal verkauft. Keiner blieb lange.','In an alley in Aurenhall stands a cold bakery. The Order has sold it three times. No one ever stayed long.']}},
 lind:{1:{n:'Familie Lind',ton:'tag',bg:['meer'],p:[['haus',180]],f:[['fluechtling',80,'idle'],['abmarit',120,'victory'],['kind',155,'idle',1,1.5]],t:['Die Linds fahren jetzt selbst zum Fischen hinaus. Der Kleine hat keine Angst mehr vor Möwen. Die Möwen haben Angst vor ihm.','The Linds go out fishing themselves now. The little one is no longer afraid of seagulls. The seagulls are afraid of him.']},
  2:{n:'Familie Lind',ton:'morgen',bg:['meer'],p:[['haus',180]],f:[['abmarit',90,'idle'],['kind',140,'idle',1,1.5]],t:['In Marits Haus sind vier Betten belegt. Sie macht sie trotzdem noch jeden Morgen selbst.','In Marit’s house, four beds are taken. She still insists on making them herself every morning.']},
  3:{n:'Vier Betten',ton:'nacht',bg:['meer'],p:[['haus',170]],f:[],t:['In einem Haus an der Möwenbucht stehen vier bezogene Betten. Die Nachbarn lüften einmal im Monat.','In a house on Gull Bay stand four beds, freshly made. Once a month, the neighbors air the rooms.']}},
 gesa:{2:{n:'Ein Krug Milch',ton:'abend',bg:['huegel'],p:[['haus',180]],f:[['smaedchen',110,'idle',0,1.5]],t:['Vor Gesas Stall steht jeden Abend ein Krug Milch. Lotte und Kael wechseln sich ab.','Every evening, a jug of milk stands outside Gesa’s barn. Lotte and Kael take turns.']},
  3:{n:'Der zweite Stein',ton:'winter',bg:['huegel'],p:[['haus',180]],f:[['smaedchen',110,'idle',0,1.5]],t:['Lotte hat den zweiten Stein behalten. Er liegt auf ihrem Fensterbrett. Sie sagt nie, für wen.','Lotte kept the second stone. It lies on her windowsill. She never says who it is for.']}},
 sack:{2:{n:'Der Korbmacher',ton:'abend',bg:['huegel'],p:[['haus',200]],f:[['abalwine',70,'idle'],['kgrosalie',116,'idle',1,1.5]],t:['Alwine und Rosalie flechten zusammen Körbe. Der dritte Hocker bleibt frei. Rosalie stellt dort jeden Abend eine Tasse hin.','Alwine and Rosalie weave baskets together. The third stool stays empty. Every evening, Rosalie sets a cup there.']}}
};
{const alt=absTafeln;absTafeln=function(art){
  const T=alt(art);if(!S)return T;
  if(abSt('sack')===2){const i=T.findIndex(t=>t.n==='Der Korbmacher');if(i>=0)T.splice(i,1)}// Rosalie ist nicht allein geblieben
  for(const id in AB_TAFEL){const x=AB_TAFEL[id][abSt(id)];
    if(!x||art==='licht'&&id==='gesa'&&abSt(id)===2)continue;// im Ende „Das Licht“ trägt Kael keine Milch
    T.splice(Math.max(1,T.length-1),0,{...x,t:x.t[0]})}
  return T}}
for(const id in AB_TAFEL)for(const s in AB_TAFEL[id]){const x=AB_TAFEL[id][s];wrEN({[x.t[0]]:x.t[1]})}
wrEN({Jost:'Jost','Der Hut':'The Hat',Emmerich:'Emmerich','Zwei Söhne':'Two Sons','Familie Lind':'The Lind Family','Vier Betten':'Four Beds','Ein Krug Milch':'A Jug of Milk','Der zweite Stein':'The Second Stone'});
