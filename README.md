# Sunseal

Ein rundenbasiertes Pixel-Rollenspiel in sieben Kapiteln mit sechs Enden.

Du bist Kael oder Kaela, Ritter des Sonnenordens. Mit Lyra, Brann und weiteren Gefährten ziehst du gegen die Schattenwesen, von Weidenau über den Nebelwald und die Dornenklamm bis zum Sternenturm. Doch was das Sonnensiegel dir zeigt, ist nicht die ganze Wahrheit. Wie die Geschichte endet, hängt davon ab, was du über dich selbst herausfindest.

Das Spiel gibt es auf Deutsch und Englisch. Dazu kommen Begleiterquests, Lagerfeuer-Gespräche, ein Schmied, eine Arena, Erfolge, eine Enden-Galerie und Neues Spiel+.

## Spielen

Öffne die GitHub-Pages-Adresse dieses Projekts im Browser.

- **iPhone/iPad:** in Safari auf „Teilen“ und dann „Zum Home-Bildschirm“ tippen.
- **Android:** in Chrome im Menü „App installieren“ wählen.
- **Computer:** in Chrome oder Edge auf das Installieren-Symbol in der Adressleiste klicken.

Nach dem ersten Start läuft das Spiel auch ohne Internet.

## Speichern

Das Spiel speichert automatisch, sobald du wieder frei laufen kannst. Zusätzlich gibt es drei feste Speicherplätze: Menü → „Speichern“. Geladen wird im Titelbild über „Fortsetzen“ (neuester Stand) oder „Spielstand laden“, unterwegs über Menü → „Laden“. Spielstände bleiben auf dem jeweiligen Gerät.

## Steuerung

Pfeiltasten oder WASD zum Laufen, Leertaste oder Enter zum Sprechen und Bestätigen, M für das Menü, Escape oder X zum Abbrechen. Am PC gibt es dazu Schnelltasten: I Gegenstände, R Ausrüstung, T Tagebuch, G Gruppe, N Ziele, B Monsterbuch, K Karte, Q Kampftempo, F Vollbild, L Ton, H zeigt die Steuerung. Auf dem Handy nutzt du das Steuerkreuz und die Tasten A und B.

## Aufbau

Es gibt keinen Build-Schritt. `index.html` enthält nur die Seite und lädt der Reihe nach die Spielteile aus `js/`. Alle Teile teilen sich dieselben Namen, deshalb ist die Reihenfolge wichtig.

| Datei | Inhalt |
| --- | --- |
| `stil.css` | Aussehen der Seite, Fenster und Tasten |
| `js/grundlagen.js` | Zeichenfläche, kleine Helfer, Einstellungen |
| `js/texte.js` | englische Übersetzung aller Texte |
| `js/klang.js` | Stimmen, Klänge, Umgebungsgeräusche, Musik |
| `js/figuren.js` | Figuren und Kacheln |
| `js/daten.js` | Werte, Ausrüstung, Gegenstände, Techniken, Monster |
| `js/karten.js` | alle Orte mit Ausgängen, Truhen und Figuren |
| `js/welt.js` | Spielstand, Eingabe, Menüs, Porträts, Welt, Wetter |
| `js/kampf.js` | Kampf, Kampfanimation, Boss-Auftritte |
| `js/story.js` | alle Szenen und Kapitel |
| `js/waechter.js` | die acht vergessenen Wächter: Begegnungen, Kaels Wahl, Hain |
| `js/rhovan.js` | Rhovan, der Werwolf vom Waldrand: Wiedersehen am Hain, Kampf, Wahl; ohne ihn jagt das Rudel Kael |
| `js/taverne.js` | die Taverne „Zum müden Ritter“ in Aurenhall: Gäste, Essen, Gerüchte, Würfelspiel, Gruppentisch |
| `js/klosterleben.js` | Mönche, Flüchtlinge, Kinder und Tiere im Kloster Morgenstein |
| `js/silbergilde.js` | Die Silbergilde: Werwolfjäger mit Silberschwertern, jagen Kael am Tag und in der Nacht, solange er Wolfsblut trägt; Gildenmeisterin Reinhild |
| `js/weidenaubild.js` | Lindenanger bei Weidenau: Karte, Requisiten, Kampfhintergrund, Musik, Tobi mit Speer, Bild der Ungenannten |
| `js/weidenau.js` | Kapitel 6 „Die Namen von Weidenau“: Namenssuche, Gräber, Bann, Ritter Tobi, Folgen in der Kathedrale |
| `js/morgensangbild.js` | Hang und Haus Morgensang: Karten, Möbel, Kampfhintergrund, Musik, junge Livia, Bild des Wiegenkinds |
| `js/morgensang.js` | Kapitel 7 „Drei Nächte“: Grab sieben, Livias drei Nächte, Kampf mit dem Wiegenlied, Folgen in Kapitel 10 |
| `js/rueckblenden.js` | Die drei späten Rückblenden (Schlafsaal, Blasebalg, ein Tag ohne Siegel): Karten, Bilder, Texte, Ablauf in der Nacht vor Aurenhall |
| `js/riegel.js` | „Der Riegel“: Aurelians Nacht am Tor vor vierzig Jahren (Mutter Oda, spielbare Rückblende, Schlüssel, neue Sätze in Kapitel 10 und in den Enden) |
| `js/biss.js` | „Der Biss“: Lyras Geständnis am Lagerfeuer nach Kapitel 7, Perle an der Gebetskette, Tagebucheintrag |
| `js/punkt.js` | „Der Punkt“ und „Falsch herum“: Tareks Geständnis am Lagerfeuer nach Kapitel 7, Magnus' offene Marschbefehle nach dem Kampf in der Kathedrale |
| `js/sonnenseitebild.js` | Die Sonnenseite: Karten des Adelsbezirks, der Häuser und des Leuchtturms, Möbel, Figuren, Musik, Bild der Laternenkrake |
| `js/sonnenseite.js` | Die Sonnenseite: Tor in Aurenhall, Bewohner, die Aufgaben „Das Licht in der Bucht“ (Haus Lindenfels) und „Efeu“ (Haus Rabenau), Folgen, Tagebuch, Abspann |
| `js/adelshaus.js` | Die Sonnenseite, zweiter Teil: die Aufgaben „Das letzte Fenster“ (Haus Rosenau) und „Der fehlende Becher“ (Haus Goldacker), Folgen nach dem Siegelfall, Tagebuch, Abspann |
| `js/handwerkbild.js` | Das Handwerkerviertel: Karte, die beiden Torbögen (Aurenhall und Gildenhof), Druckerei, Färberei, Figuren, Musik |
| `js/handwerk.js` | Das Handwerkerviertel: Wege hinein, Bewohner, die Aufgabe „Der Druckfehler“, Folgen nach dem Siegelfall, Tagebuch, Abspann |
| `js/domviertelbild.js` | Das Domviertel: Karte, Durchgang neben der Kathedrale, Siegelwerkstatt von außen, Kerzen, Novizengarten, Figuren, Musik |
| `js/domviertel.js` | Das Domviertel: Weg hinein, Pilger, die Aufgabe „Ein Zettel für später“, Folgen nach dem Siegelfall, Tagebuch, Abspann |
| `js/marktbild.js` | Das Marktviertel: Fischtisch, Markttage, Figuren, Gottfrieds Fass in der Möwenbucht |
| `js/markt.js` | Das Marktviertel: die Aufgabe „Fisch am Freitag“, Folgen nach dem Siegelfall, Markttage, Tagebuch, Abspann |
| `js/vergabebild.js` | Kapitel 8: Dorf Schilfgrund im Irrmoor, Haus Hohenlicht, Siegelwerkstatt, Figuren, Musik, Festsaal im Kampf |
| `js/vergabe.js` | Kapitel 8 „Die Vergabe“: Geschichte, Festmahl, Boss Herzogin Theodora, Entscheidung, Folgen in Kapitel 10 |
| `js/altebekannte.js` | Alte Bekannte: Wen Kael verschont oder verraten hat, der kommt später als Helfer oder als Rächer zurück |
| `js/weissdorngilde.js` | Die Weißdorngilde: Vampirjäger, drei Viertel so stark wie die Silbergilde, jagen Kael am Tag und in der Nacht, solange er Vampirblut trägt; Gildenmeister Korbinian |
| `js/waechterkampf.js` | Wächter rufen: fünf Runden, Fähigkeiten, Ultimates |
| `js/aelis.js` | Aelis: Aussehen ihrer Künste, Ultimate und Angriffe als Gegnerin |
| `js/vharn.js` | Vharn: Lage seines Mauls, Feuerstrom, Ultimate und Angriffe als Gegner |
| `js/waechterbilder.js` | Kampfbilder der Wächter |
| `js/gildenruestung.js` | persönliche Rüstungen der zehn Helden, Gluttracht und ihre Wirkungen im Kampf |
| `js/gilden.js` | Essegilde: Gildenhof, Gildenbuch, Ränge, acht Missionen, Hammerspiel |
| `js/gildenwerk.js` | gemeinsames Werk aller Gilden: Missionen, Ränge, Vorteile, Trachten, Schleichen |
| `js/gildenhand.js` | Stille Hand: Versteck, acht Missionen, sechs Schleichkarten |
| `js/gildenfaehrte.js` | Fährtengilde: Hadwig und acht Missionen |
| `js/gildenhandel.js` | Handelsgilde: Barthel, Käthe, Wagen und acht Missionen |
| `js/gildenschluss.js` | gemeinsamer Schluss: Tisch der vier Gilden, Glocke von Kessel, Abspann |
| `js/offeneaugen.js` | zweiter Durchgang „Mit offenen Augen“: neue Sätze in bekannten Szenen, Namen aus dem Traum |
| `js/titelchor.js` | Frauenchor im Titelmenü, die Aufnahme liegt in `musik/titelchor.mp3` |
| `js/pc.js` | am PC: großes Breitbild, Schnelltasten, Tastenhinweise, Lichtstufe „Sehr schön“ |
| `js/kapitel.js` | Kapitelanzeige: Zeile auf der Karte, Zeile im Menü, Titelkarten |
| `js/update.js` | meldet im Titelbild und auf der Karte, wenn eine neue Version bereitliegt; die eigene Nummer steht im Titelbild unten links |
| `js/rastplatz.js` | eigenes Lager: Zelte der Gefährten, Trophäen, Hütte für Nox, wächst in vier Stufen |
| `js/garnitur.js` | passende Ausrüstung: Bonus für Waffe, Rüstung und Kopfschutz derselben Gruppe |
| `js/start.js` | Zeichnen, Zielhilfe und Spielstart |

Bei jedem Release die Cache-Version in `sw.js` hochzählen und dieselbe Zahl bei `?v=` in `index.html` eintragen, damit alle Teile gemeinsam neu geladen werden. Dazu oben in `neues.json` einen Eintrag mit dieser Zahl ergänzen (deutsch und englisch, ein bis drei kurze Sätze, nichts aus der Geschichte verraten): Das Spiel zeigt ihn beim Aktualisieren unter „Das ist neu“.
