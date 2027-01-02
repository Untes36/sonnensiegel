# Automatischer Spieltest

Ein Bot spielt Sunseal im Browser und schreibt einen Bericht.

## Starten

Einmalig im Ordner `tests`:

```
npm install
npx playwright install chromium
```

Danach:

```
node spieltest.mjs
```

Der Test dauert etwa eine halbe Stunde. Der Bericht liegt danach in `tests/ergebnis/bericht.md`, dazu Bildschirmfotos von jeder Karte, jedem Menü und jeder Niederlage.

Optionen:

- `--minuten=3` kürzer spielen (Standard: höchstens 15 Minuten pro Lauf)
- `--sprachen=en` nur eine Sprache
- `--ohne-alt` alte Spielstände nicht prüfen
- `--sichtbar` Browserfenster zeigen, um dem Bot zuzusehen

## Was geprüft wird

1. **Texte im Code:** Jeder deutsche Text im Spielcode (`js/`, bei alten Versionen `index.html`) wird durch die englische Übersetzung geschickt. Was danach noch deutsch aussieht, steht im Bericht, mit Datei und Zeilennummer.
2. **Durchspielen auf Deutsch und Englisch:** Der Bot startet ein neues Spiel (Kael, Leicht), folgt der Zielhilfe, kämpft mit „Auto“ und drückt alle Texte weiter. Im Englischen wird alles, was auf dem Bildschirm steht, auf deutsche Reste geprüft. Verliert die Gruppe zweimal, bekommt sie fünf Stufen dazu; das steht dann im Bericht.
3. **Menüs:** Jeder Punkt des Hauptmenüs wird einmal geöffnet.
4. **Speichern und Laden:** Speichern in Platz 1, Seite neu laden, dann „Fortsetzen“ und „Spielstand laden“. Der Test vergleicht Ort, Kapitel, Gold, Gruppe, Gegenstände und Story-Fortschritt.
5. **Alte Spielstände:** Ältere Versionen des Spiels aus der Git-Geschichte werden kurz gespielt. Deren Spielstand wird in die aktuelle Version geladen, dann werden die Menüs geöffnet und es wird weitergespielt.

Jeder JavaScript-Fehler und jede fehlende Datei wird mitgeschrieben. Gibt es Fehler, endet der Test mit Code 1.

## Gut zu wissen

- Das Spiel wird nicht verändert. Der Test fügt beim Ausliefern einen kleinen Haken in `js/start.js` ein (bei alten Versionen in `index.html`), über den der Bot das Spiel lenkt.
- Die Entscheidungen im Spiel trifft der Bot einfach: erst die erste Antwort, kommt dieselbe Frage wieder, die nächste. Welches Ende er erreicht, ist also eher Zufall.
- Die Textprüfung erkennt Deutsch an Umlauten und typischen Wörtern. Ein paar Treffer können Fehlalarme sein.

## Ziele, Pfeil und Weltkarte

`node zielliste-test.mjs` (etwa 30 Sekunden) prüft die Zielliste nach Ort und nach Kapitel (`js/zielliste.js`): Fristen in Kapitel 3 bis 6, jedes Ziel genau einmal, Reiter, Markieren, alter Spielstand, beide Sprachen. `--zeig` druckt alle Gruppen.

`node verfolgen-test.mjs` (etwa 25 Sekunden) prüft das Markieren mehrerer Nebenziele, den Zielpfeil und die Karten auf Deutsch und Englisch mit einem alten Spielstand.

## Eigenes Lager

`node rastplatz-test.mjs` (mit `de` oder `en` dahinter je etwa 50 Sekunden, beide gleichzeitig möglich) prüft Hinweg und Rückweg, die vier Stufen, Trophäen mit und ohne Siegel, Nox, 480 zufällige Lager auf Erreichbarkeit und die Übersetzung mit einem alten Spielstand.

`node briefe-test.mjs` (mit `de` oder `en` dahinter, beide gleichzeitig möglich) prüft die Post im Lager: Zustellen mit Abstand, Hinweis am Lagerfeuer, Lesen mit und ohne Siegel, Beilagen, die Bedingung jedes Briefs, Übersetzung und ob jeder Brief auf den Bildschirm passt.

## Sirenen

`node gebietsgegner-test.mjs` (etwa 1 Minute) prüft die 14 Gebietsgegner: Auftauchen je Gebiet, Zeichnung, alle Fähigkeiten, Texte und Monsterbuch auf Deutsch und Englisch mit einem alten Spielstand.

`node sirenen-test.mjs` (etwa 30 Sekunden) prüft die Sirenen der Möwenbucht: Auftauchen bei Tag und Nacht, alle Fähigkeiten, Texte und Monsterbuch auf Deutsch und Englisch mit einem alten Spielstand.

## Balance auf allen Schwierigkeiten

`node balance-test.mjs` (auf vier Kernen etwa 2 Minuten je Schwierigkeit, mit `--n=16` rund eine) kämpft alle Bosse, Gebiete und besonderen Kämpfe viele Male durch, im echten Spielcode ohne Bilder und Wartezeiten. Die Tabelle zeigt je Schwierigkeit Siege, Runden, übrige LP und Gefallene, einmal mit dem Auto-Knopf und einmal klug gespielt (Techniken, Heilung, Abwehr), dazu drei Stufen zu niedrig und vier Stufen darüber. Mit `--gestalt` verwandeln sich Kael und Nox gleich in Runde 1, mit `--ng=1` läuft alles als Neues Spiel+. Die ganze Liste auf einmal kann den Arbeitsspeicher sprengen („Target crashed“), dann mit `--nur=` in Teilen messen.

- `--n=100` mehr Kämpfe je Zeile (Standard 30)
- `--grad=2` nur eine Schwierigkeit (0 Leicht, 1 Normal, 2 Schwer, 3 Alptraum)
- `--nur=benedikt,tarek*` nur bestimmte Kämpfe
- `--json=datei` Ergebnisse speichern
- `--bund=kreis` oder `--bund=daemmerung` ab Kapitel 3 mit den Techniken der Fraktion statt des Lichts

Die Stufen, bei denen die Kämpfe stattfinden, sind geschätzt (Tabelle `F` im Test). Die Stellschrauben stehen oben in `js/kampf.js` (`GRAD`, `BOSS_GRAD`, `GRAD_ALLEIN`, `ALP_AURELIAN`) und in `js/faehigkeiten.js` (`PLAN_BALKEN`, `ALP_CH`, `ALP_PAUSE`).

## Alptraum

`node alptraum-test.mjs` startet ein neues Spiel auf Alptraum über das Titelmenü, stellt einen alten Spielstand darauf um, lädt ihn neu, kämpft und prüft die Erfolge, auf Deutsch (PC) und Englisch (Handy).

## Ultimates

`node ultimates-test.mjs` zeigt alle zehn Ultimates, die der beiden Fraktionen und die der Wolfsgestalt (dazu den Menüpunkt) in zwei Sprachen und Tempi, gegen eine Gruppe und einen Boss, auch mit tödlichem Treffer, und lädt einen alten Spielstand.

## Boss-Angriffe

`node bossangriffe-test.mjs` zeigt jeden angekündigten Angriff aller Bosse in zwei Sprachen und Tempi, gegen eine Gruppe, gegen einen einzelnen Helden und mit tödlichem Treffer. Er prüft auch, dass kein Boss ohne eigene Szene bleibt, und lädt einen alten Spielstand.

## Kampfhintergründe

`node kampfgrund-test.mjs` (etwa anderthalb Minuten) führt auf jeder Karte einen Kampf, draußen auch nachts, einmal am PC und einmal am Handy, und lädt dafür einen alten Spielstand. Mit einem Ordner als Zusatz (`node kampfgrund-test.mjs /tmp/bilder`) legt er von jedem Kampf ein Bild ab.

## Techniken

`node techniken-test.mjs` führt alle Techniken aller Helden aus (rund vier Minuten): in zwei Sprachen und Tempi, gegen eine Gruppe, einen Boss und mit tödlichem Treffer, dazu ein alter Spielstand. Eine neue Technik braucht einen Eintrag in `TK` (js/techniken.js), sonst meldet der Test sie.

## Heiler-Techniken und Technik-Menü

`node heilkunst-test.mjs` (etwa 20 Sekunden) prüft die Reiter Angriff, Heilung und Unterstützung (Tasten und Antippen), die neuen Techniken von Lyra und Ivette und die Wolfskünste, auf Deutsch und Englisch mit einem alten Spielstand.

## Neue Künste

`node wirkungen-test.mjs` (etwa 20 Sekunden) prüft die Anzeige der Wirkungen im Kampf aus js/wirkungen.js: ob jede Wirkung im Spielcode ein Symbol hat, Restrunden, Texte auf Deutsch und Englisch und dass die Symbole keine LP verdecken, mit einem alten Spielstand.

`node kuenste-test.mjs` (etwa eine halbe Minute) prüft die Techniken aus js/kuenste.js: wer sie lernt, Cassians Speerwürfe (Speer verlässt die Hand und kommt zurück), Wirkungen und englische Texte, mit einem alten Spielstand. Das Aussehen aller Techniken prüft `techniken-test.mjs`.

## Hasel

`node hasel-test.mjs` (etwa eine Minute) prüft Hasel aus js/hasel.js und js/haselstory.js auf Deutsch und Englisch: Beitritt im neuen Spiel und im alten Spielstand, ihre Zauber (Saatkorn, Dornenhecke, Wurzelgriff, Ultimate), die Begleiterquest „Der Knoten“, beide Enden, den Abspann und alle englischen Texte. Wie stark sie im Vergleich zu Brann ist, zeigt `node balance-test.mjs --grad=1 --tausch=brann:hasel`.

`node levin-test.mjs` (etwa eine Minute) prüft Levin aus js/levin.js und js/levinstory.js auf Deutsch und Englisch: Beitritt im alten Spielstand mit und ohne Siegel, seine Zauber, die sechs Kugeln, das Arsenal, die Begleiterquest „Das letzte Schwert“, den Abspann und alle englischen Texte. Seine Stärke zeigt `node balance-test.mjs --grad=1 --tausch=brann:levin`.

## Waffen und Rüstungen

`node sense-test.mjs` prüft Kaelas Sensen (unter einer Minute): Bild und Name jeder Waffe, Schwung, Techniken, Ultimate, Rückblende, alter Spielstand, deutsch und englisch, und dass Kael sein Schwert behält. Ein neues Schwert für Kael braucht einen Eintrag in `SENSE` (js/sense.js).

`node schmiede-test.mjs` zieht jeder Figur jedes Stück an, das sie tragen darf (rund eine Minute): Kampf, Karte und Porträt, dazu Laden, alter Spielstand und ein Kampf in zwei Sprachen. Eine neue Waffe braucht eine Zeichnung in `SW_BILD` oder eine Grundform aus `SW_ART` (js/schmiede.js).

## Musik der Fraktionen

`node fraktionsmusik-test.mjs` (etwa eine halbe Minute) prüft mit einem alten Spielstand, ob in den Hauptsitzen, in Gesprächen und in den Bosskämpfen das richtige Stück läuft und ob die Lautstärke zu den übrigen Stücken passt. `--wav=ordner` speichert Hörproben.

## Gespräche unterwegs

`node unterwegs-test.mjs` (etwa 25 Sekunden) prüft die Gespräche beim Laufen (js/unterwegs.js) mit einem alten Spielstand, auf Deutsch mit Kael und auf Englisch mit Kaela: Beginn, Pause bei Menü und Kampf, Ende, Reihenfolge, Ausschalter und ob jede Zeile ins Bild passt.

## Monsterbuch

`node monsterbuch-test.mjs` (etwa eine halbe Minute) prüft beide Seiten aller Gegner in jeder Stufe, Umblättern, Hinweise nach neuen Rissen, Kapitelwechsel und Neues Spiel+, auf Deutsch am PC und auf Englisch in Handygröße, mit einem alten Spielstand. Ein neuer Gegner braucht `LORE[id]=[Orden, Wahrheit]`; wer durch das Siegel als Schatten erscheint, dazu einen Eintrag in `MB_OPFER` (js/monsterbuch.js).

## Kapitel der Gefährten

`node gefaehrtenkapitel-test.mjs` (rund drei Minuten) spielt die fünf Kapitel (js/gefaehrtenkapitel.js) mit beiden Entscheidungen, auf Deutsch mit Kael und auf Englisch mit Kaela, prüft Wege, Pfeile, Belohnungen, die Nacht vor Aurenhall und die Tafeln im Abspann und lädt einen alten Spielstand. `--nur=bilder` legt Bilder aller neuen Figuren und Boss-Angriffe ab.

## Kopfgeldjagden

`node kopfgeld-test.mjs --parallel=4` (rund drei Minuten) spielt alle sieben Jagden vom Anschlagbrett (js/kopfgeld.js) einmal mit Zuschlagen und einmal mit Verschonen, auf Deutsch mit Kael und auf Englisch mit Kaela in Handygröße, prüft Wege, Pfeile, Belohnungen, Rückseiten im Monsterbuch, Abspann und einen alten Spielstand. Ein neuer Gesuchter braucht einen Eintrag in `KG`, die Texte `id_1`, `id_vor`, `id_tot`, `id_frei` und einen Gegner in js/kopfgeldgegner.js.

## Vergessene Wächter

`node waechter-test.mjs --parallel=4` (rund fünf Minuten) spielt alle acht Begegnungen (js/waechter.js) einmal mit Verschonen und einmal mit Beute, auf Deutsch mit Kael und auf Englisch mit Kaela in Handygröße, prüft Wege, Nebenziele, Namen, die Kette, die Enden und die Rückseiten im Monsterbuch. Die Läufe `rufen-de-handy` und `rufen-en` rufen jeden Wächter über das Kampfmenü (js/waechterkampf.js): fünf Runden, Ultimate, Rückkehr der Helden, nur einmal pro Kampf. `node balance-test.mjs --nur='wvesper,ruf-*'` misst ihre Stärke als Gegner und als Helfer.

## Orte, die sich durch Taten verändern

`node ortswandel-test.mjs` (rund drei Minuten) spielt die sieben Aufgaben in Weidenau, der Möwenbucht und Aurenhall (js/ortswandel.js) mit beiden Entscheidungen, auf Deutsch mit Kael und auf Englisch mit Kaela. Geprüft werden Ankunftsszene, Pfeile, Wege, Nachtbedingung, Belohnungen, neue Sätze, die Tafeln im Abspann und ein alter Spielstand. `--nur=gut-de --wer=w1,a3` beschränkt den Lauf.

## App-Symbole

`python3 icon-bauen.py` zeichnet die vier App-Symbole neu (goldenes Sonnensiegel auf blauem Grund).

## Kapitelanzeige

`node kapitel-test.mjs` (etwa eine Minute) prüft die Kapitelzeile auf der Karte und im Menü, die Titelkarten bei jedem Kapitelwechsel, das Überspringen und einen alten Spielstand, auf Deutsch am PC und auf Englisch in Handygröße.


## Hinweis auf eine neue Version

`node update-test.mjs` (etwa eine Minute) tut so, als käme eine neue Version heraus (js/update.js, sw.js), und prüft den Knopf im Titelbild und auf der Karte, „Später“, Speichern und Neuladen, einen alten Spielstand, eine noch alte Seite im Netz den Start ohne Internet und die Liste „Das ist neu“ aus `neues.json`, auf Deutsch am PC und auf Englisch in Handygröße.

## Vampirgestalt

`node vampir-test.mjs` (etwa eine Minute) prüft das Angebot der Vampirfürstin (js/vampir.js, Aussehen in js/vampirbild.js), Ablehnen, den Wechsel vom Wolfsblut und zurück, die LP am Tag und in der Nacht, Verwandlung, alle Blutkünste, die Ultimate „Karmesinnacht“, Auto-Kampf und einen alten Spielstand, mit Kael und Kaela auf Deutsch und mit Kaela auf Englisch in Handygröße.

## Nox als Werwolf

`node noxwolf-test.mjs` (etwa eine Minute) prüft die getrennten Angebote des Werwolfs für die Hauptfigur und für Nox (js/noxwolf.js), auch wenn die Hauptfigur Vampirblut trägt, dazu Verwandlung, eigene Wolfskünste, die Panik der Gegner und einen alten Spielstand. `--bilder=ordner` speichert Bilder.

## Gilden

`node gilden-test.mjs --parallel=3` spielt die Essegilde (js/gilden.js) vom Eintritt bis zum Meisterstück, auf Deutsch mit Kael und auf Englisch mit Kaela in Handygröße, prüft jede Rüstungswirkung im Kampf (js/gildenruestung.js) und macht Bilder von Gildenhof, Esse, Hammerspiel und allen Rüstungen. Einzelne Teile: `--nur=weg-de,weg-en,weg-en2,wirkung,bilder`. Bericht und Bilder liegen in `ergebnis/gilden/`.

Die Teile `hand`, `faehrte` und `handel` (je `-de`, `-en`, `-en3`) spielen die anderen drei Gilden mit unterschiedlichen Entscheidungen bis zur Glocke von Kessel. Auf den Schleichkarten sucht der Test selbst einen ungesehenen Weg. Einzeln: `node gilden-test.mjs --laut --nur=hand-de`.

## Rhovan und sein Rudel

`node rhovan-test.mjs` (etwa eine Minute) prüft das Wiedersehen mit dem Werwolf am Hain (js/rhovan.js): wann er kommt, Spur bei Tag, Kampf, Verschonen und Töten, Rufen im Kampf, die Jagd der drei Elite-Werwölfe mit Warnung, Tagebuch, Monsterbuch und Enden, auf Deutsch mit Kael und auf Englisch mit Kaela in Handygröße. Mit `--bilder=ordner` entstehen Bilder, mit `--nur=schonen` oder `--nur=toeten` läuft nur eine Seite. Wie stark die Jäger im Vergleich zu den Schattenreitern sind, zeigt `node balance-test.mjs --nur='wrhovan,rw*,reiter-drei'`.

## Rüstungen einschmelzen

`node schmelze-test.mjs` (mit `de` oder `en` nur eine Sprache, je etwa 30 Sekunden) prüft das Einschmelzen bei der Schmiedin, das Verstärken mit Schmelzstahl (+4 für alle, +5 mit der Essegilde), die Schmiedinnen der Gilden und die Anzeige des Vorrats beim Einkaufen, mit einem alten Spielstand.

## Silbergilde

`node silbergilde-test.mjs` (etwa eine Minute) prüft die Werwolfjäger (js/silbergilde.js): wen sie jagen, Warnung und Angriff am Tag und in der Nacht, Silber gegen Verwandelte, Vorrang des Rudels, Wechsel zum Vampirblut und zurück, Gildenmeisterin Reinhild mit beiden Entscheidungen und einen alten Spielstand, auf Deutsch mit Kael und auf Englisch mit Kaela. `--bilder=ordner` speichert Bilder.

## Weißdorngilde

`node weissdorngilde-test.mjs` (etwa eine Minute) prüft die Vampirjäger (js/weissdorngilde.js) auf dieselbe Weise wie die Silbergilde, dazu ihre Stärke (drei Viertel der Silbergilde) und dass immer nur eine der beiden Gilden jagt. Den Vergleich im Kampf zeigt `node balance-test.mjs --nur='silber-*,dorn-*,silbermeisterin,vampirmeister'`.

`node vharn-test.mjs` (etwa eine Minute) prüft Vharn (js/vharn.js): Feueratem und Ultimate als Wächter, seine drei mächtigen Angriffe als Gegner in allen drei Gestalten, ob das Feuer genau aus dem Maul kommt und ob sein Gesicht im Einschub zu sehen ist.

`node aelis-test.mjs` (unter einer Minute) prüft Aelis (js/aelis.js): ihre drei Künste, die Ultimate und ihre zwei mächtigen Angriffe als Gegnerin, in jedem Kampftempo, gegen viele Gegner, gegen einen Boss und mit tödlichem Treffer.

## Kampfhinweise

`node kampfhilfe-test.mjs` (etwa 30 Sekunden) prüft die Hinweise für Neulinge: jeder zur rechten Zeit und nur einmal, abschaltbar, still bei alten Spielständen, im Neuen Spiel+ und im Auto-Kampf.

## Elemente

`node elemente-test.mjs` (etwa 45 Sekunden) prüft Schwächen und Schutz bei Gegnern und Helden, die Wurfgegenstände und die Anzeige in Kampf, Status und Monsterbuch, auf Deutsch (PC) und Englisch (Handy) mit einem alten Spielstand. Ein neuer Gegner oder Held ohne Zeile in js/elemente.js wird gemeldet.

`node bewegung-test.mjs` (etwa eine Minute) malt jede Figur des Spiels in jeder Haltung mit allen Übergängen, auch als Schatten, prüft Größe und Platz der Gegner und lässt Kaela mit der Sense, Kaela unter dem Siegel und den Halbwolf kämpfen (js/bewegung.js).
- `node laufen-test.mjs`: Laufen auf der Karte (js/laufen.js), alle Figuren in allen Bildern, gleichmäßiges Tempo, etwa eine halbe Minute
- `node schwertschild-test.mjs`: Kael mit Schwert und Schild (js/schwertschild.js), alle Rüstungen, fünf Techniken, Kaela unverändert, etwa eine Viertelminute
- `node wasser-test.mjs`: Wasser (js/wasser.js): Brandung, Spiegelbilder, Pfützen, Spritzer und Spuren auf allen Karten, PC, Handy und Licht „Einfach“, etwa anderthalb Minuten

`node begegnungen-test.mjs` (etwa eine Minute) prüft die zufälligen Begegnungen unterwegs (js/begegnungen.js) mit einem alten Spielstand, auf Deutsch mit Kael und auf Englisch mit Kaela: eine Begegnung mit echtem Kampf, alle Begegnungen mit allen Antworten, freie Plätze auf sieben Karten, Abstand zu Reitern und Jägern auf 6000 Schritten.
- `node ortsruf-test.mjs`: Ruf in den Orten (js/ortsruf.js): Stufen, Grüßen, Tuscheln, Weglaufen und Zurückkommen, Preise, Gasthaus, Menü, Englisch, etwa anderthalb Minuten
- `node frisuren-test.mjs`: Frisuren und Barbier (js/frisuren.js, js/frisuren2.js, js/barbier.js): zehn Frisuren je Held in Porträt, Kampf und Karte, Ablauf, Gold, Speichern, Deutsch und Englisch, PC und Handy, etwa eine Minute

`node altebekannte-test.mjs` (etwa zwei Minuten, mit `--nur=gut-de` usw. in Teilen gleichzeitig startbar) prüft die alten Bekannten (js/altebekannte.js): alter Spielstand, Abstand in Kämpfen, alle sieben Begegnungen als Helfer und als Rächer mit beiden Antworten, mit und ohne Siegel, die Helfer am Portal der Kathedrale und alle Texte, auf Deutsch mit Kael und auf Englisch mit Kaela. `--bilder=ordner` speichert Bilder.
- `node geheimboss-test.mjs`: Geheime Bosse (js/geheimboss.js, js/geheimgegner.js): Seiten, alle drei Rätsel falsch und richtig, Niederlage und Sieg, ohne Siegel, Beute, alter Spielstand, Englisch, Handy, etwa zwei Minuten; mit `--nur=siegel-de` usw. in Teilen startbar

## Zurufe im Kampf

`node zurufe-test.mjs` (etwa eine Minute) prüft die Zurufe der Gefährten (js/zurufe.js): jeden Anlass einmal, dass die Zweifel mit den Kapiteln lauter werden, Kaels Antworten, fliehende Gegner, den Menüpunkt „Ziehen lassen“, den Schalter in den Einstellungen, die Übersetzung und drei ganze Kämpfe im Auto-Modus.

## Kapitel 6: Die Namen von Weidenau

`node weidenau-test.mjs` (etwa zehn Minuten; `--nur=karte,bilder` eine Minute) spielt Kapitel 6 (js/weidenau.js) vom Höhlenausgang bis zum Zug der Schatten durch: alle drei Ausgänge mit Tobi und ihre Folgen in der Kathedrale, Deutsch und Englisch, Kael allein, ein alter Spielstand auf dem Weg nach Aurenhall und das Überspringen im Neuen Spiel+. `karte` prüft, dass man auf dem Lindenanger überall hinkommt, `bilder` nimmt die Angriffe beider Bosse auf. Mit `--laut` steht der Fortschritt da.

## Kapitel 7

`node morgensang-test.mjs` (etwa fünf Minuten; `--nur=karte,bilder` eine Minute) spielt Kapitel 7 (js/morgensang.js) vom Hügelkönig bis zurück zu Grab sieben durch: die drei Nächte als Livia, beide Entscheidungen am Ende und ihre Folgen im letzten Kampf, Deutsch und Englisch, Kael allein, Kaela, Speichern mitten in der Nacht, ein alter Spielstand, der Grab sieben schon kennt, und das Überspringen im Neuen Spiel+. `karte` prüft, dass man am Hang und im Haus überall hinkommt, `bilder` prüft den Kampf gegen das Wiegenkind (Klingen halten an, das Lied schläfert ein). Mit `--laut` steht der Fortschritt da.

## Späte Rückblenden

`node rueckblenden-test.mjs` (etwa eine Minute, mit `--parallel=4` 45 Sekunden) spielt die drei Rückblenden ohne Siegel (js/rueckblenden.js) auf Deutsch und Englisch durch: einzeln am Lagerfeuer, alle drei in der Nacht vor Aurenhall, Speichern und Laden mittendrin, Rückkehr an denselben Ort, Tagebuch und das andere Gespräch mit Aurelian in Kapitel 10. `--bild` macht Bilder.

`node riegel-test.mjs` (etwa 45 Sekunden) prüft „Der Riegel“ (js/riegel.js) auf Deutsch und Englisch: Klopfen in der Sonnenburg, Nebenziel und Schlüssel bei Mutter Oda, die Nacht am Tor mit beiden Antworten, Speichern mittendrin, Gespräch mit Aurelian mit und ohne Schlüssel und Isaura, Tafeln im Abspann. `--bild` macht Bilder.

`node biss-test.mjs` (etwa eine halbe Minute) prüft „Der Biss“ (js/biss.js) auf Deutsch und Englisch: Lyras Szene am Lagerfeuer nach Kapitel 7 mit beiden Antworten, mit und ohne Gebetskette und „Der Riegel“, nur einmal, danach die Nacht vor Aurenhall, und dass sie ohne Lyra, mit Siegel oder vor Kapitel 7 ausbleibt. `--bild` macht Bilder.

`node punkt-test.mjs` (etwa eine Minute) prüft „Der Punkt“ und „Falsch herum“ (js/punkt.js) auf Deutsch und Englisch: Tareks Geständnis nach „Der Biss“ mit beiden Antworten und jedem Verbleib des Notizbuchs, Magnus an der Feuerschale und im Gespräch, mit und ohne Cassian, und wann die Szenen ausbleiben. `--bild` macht Bilder.

`node sonnenseite-test.mjs` (etwa zwei Minuten, mit `--parallel=4`) prüft die Sonnenseite (js/sonnenseite.js, js/adelshaus.js) auf Deutsch und Englisch: wann das Tor in Aurenhall offen ist, alle vier Aufgaben mit jeder Wahl, einmal mit echtem Kampf gegen die Laternenkrake, dieselben Häuser nach dem Siegelfall, ob alle Figuren und Ausgänge erreichbar sind, Tagebuch und Tafeln im Abspann. Die Fälle `haus-…` prüfen Haus Rosenau und Haus Goldacker, auch wenn das Siegel mitten in den Aufgaben fällt. `--bild` macht Bilder.

## Der Sturz in der Klamm

`node sturz-test.mjs` (etwa eine halbe Minute) prüft den Sturz in der Dornenklamm: Ablauf, Abkürzen, alte Spielstände, das Loch in der Nacht und am Morgen, und dass in der Höhle der alte Satz weg ist.

## Unterstadt: Häuser, Gefallen, Suppenabend

`node unterleben-test.mjs` (etwa anderthalb Minuten) prüft js/unterleben.js und js/suppenabend.js: die fünf Gefallen, den Suppenabend, die Nacht bei Dorte, das Wiedersehen in der Nacht der Fackeln, die Häuser danach, alte Spielstände und das Englische. `--nur=orden-de,kreis-en,daemmerung-en,alt` wählt Durchläufe aus, `--bilder` legt Bilder nach ergebnis/unterleben/. Das ganze Kapitel spielt weiter `aufstand-test.mjs` durch.

`node schueler-test.mjs` (etwa eineinhalb Minuten, mit `--nur=mild,hart` in Teilen startbar) prüft Kaels Schüler (js/schueler.js): alle vier Treffen auf der Karte in den Richtungen mild, hart und gemischt, den Kampf ohne Gegenwehr, alle vier Ausgänge, Mettes Heft, die Tafel in jedem Ende, Vorbeigehen ohne Reden, Speichern und Laden und alle Texte, auf Deutsch und Englisch, mit Kael und Kaela. `--bilder=ordner` speichert Bilder.

`node hexenzirkel-test.mjs` (etwa 40 Sekunden je Fall; `--nur=brennt-de,altstand`, `--bilder`) prüft das Pfandhaus im Irrmoor (js/pfandhaus.js, hexengegner.js, hexenboss.js, hexenstory.js): alle Pfänder, die drei Aufgaben, den Gläubiger, das Schuldbuch, den Abspann und einen alten Spielstand.

## Das Lied über Kael

`node heldenlied-test.mjs` (etwa dreieinhalb Minuten; `--nur=de,en,handy,bilder,klang`) prüft js/heldenlied.js: Lienhards Zuruf, das Menü, die Heldenfassung mit wechselnden Strophen, Abkürzen und Abbrechen, die durchschimmernde Zeile, die wahre Fassung mit Wahl und neuem Kehrreim, alte Spielstände, Versmaß, alle Wandteppiche und die Lautstärke. `--wav=ordner` speichert Hörproben.

`node siegespose-test.mjs` (etwa eine halbe Minute) prüft die Siegesposen (js/siegespose.js): die Stimmung jedes Gefährten aus Schuld und Vertrauen, freie Plätze ohne Überlappen am PC und am Handy, Nox bei Kael und Kaela, Verwandelte, einen Sieg mit gefallenem oder ohne Kael und einen echten Kampf mit altem Spielstand. `BILDER=/ordner` legt Bilder ab.

`node vertrauen-test.mjs` (etwa eine halbe Minute) prüft das Vertrauen (js/vertrauen.js): wie jeder Gefährte über Kaels Taten urteilt, alte Spielstände, Gespräche am Lagerfeuer, ob Cassian und Hasel bleiben, den Hinweis unterwegs, die Herzen im Menü am PC und am Handy und das Speichern. `BILDER=/ordner` legt Bilder ab.

`node boden-test.mjs` (etwa 20 Sekunden) prüft die Böden der Gegenden (js/boden.js): alte Spielstände, jede Gegend mit mindestens zwei zusätzlichen Böden, Trampelpfade nur über begehbare Felder, Malzeit je Karte, Handy und Breitbild.

`node verletzt-test.mjs` (etwa eine halbe Minute) prüft die verletzten Helden (js/verletzt.js): Stufen unter der Hälfte und unter einem Viertel des Lebens, gebeugte Haltung, Risse bei jedem Helden mit jeder eigenen Rüstung und Waffe, Heilung und abgeschaltete Bewegung im Kampf auf PC und Handy.

## Wandel

`node wandel-test.mjs` (etwa 30 Sekunden) prüft, wie Kaels Taten und Risse Schatten, Blick und Siegel verändern (`js/wandel.js`): Stufen, alte Spielstände, alle Gestalten, mit und ohne Lichtstufe, PC und Handy.
