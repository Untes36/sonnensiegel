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

`node verfolgen-test.mjs` (etwa 25 Sekunden) prüft das Verfolgen von Nebenzielen, den Zielpfeil und die Karten auf Deutsch und Englisch mit einem alten Spielstand.
