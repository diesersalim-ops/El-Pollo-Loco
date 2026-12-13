# El Pollo Loco

Jump-and-Run im Browser (HTML, CSS, JavaScript, Canvas). Pepe sammelt Münzen und Salsa-Flaschen, springt Hühnern auf den Kopf und besiegt die Riesenhenne(Boss).

## Starten
`index.html` über einen kleinen Webserver öffnen (zum Beispiel die VS-Code-Erweiterung „Live Server“). Steuerung: Pfeiltasten, Leertaste (Sprung), D (Flasche werfen); auf Handy und Tablet Knöpfe am unteren Rand.
Wenn das Spiel gestartet wird bedient man es mit der Maus.

## Aufbau
- `index.html`, `style.css`, `js/script.js` (Seite, Knöpfe), `js/game.js` (Spielstart und -ende)
- `classes/` alle Klassen (`*.class.js`), `templates/` HTML-Vorlagen (Endscreen)
- `img/` Grafiken, `audio/` Töne, `assets/` Schrift und Favicon, `css/` Stile, `html/` Impressum
- `werkzeuge/soundsErzeugen.cjs` erzeugt die Töne (Platzhalter, können durch echte Aufnahmen gleichen Namens ersetzt werden)
- `pruefen/` Prüfwerkzeuge (nur Entwicklung), `doku/` Anforderungen, Plan, Bericht

## Credits
- Grafiken: Lernmaterial der Developer Akademie
- Töne: selbst erzeugt mit `werkzeuge/soundsErzeugen.cjs`
- Schrift: Boogaloo, SIL Open Font License 1.1 (Lizenztext: `assets/fonts/OFL.txt`)

## Abweichungen vom Lernmaterial

Einige Dinge habe ich bewusst anders gelöst, als es im Lernmaterial gezeigt wird. Die Checkliste schreibt hier nichts anderes vor.

Das Spiel läuft nicht mit `setInterval`, sondern mit `requestAnimationFrame` und einem festen Takt von 60 Schritten pro Sekunde. So läuft es auf jedem Bildschirm gleich schnell, und beim Neustart lässt es sich sauber anhalten.

Die Touch-Knöpfe reagieren auf `pointerdown` und `pointerup` statt auf `touchstart` und `touchend`. Damit funktionieren sie mit dem Finger, mit einem Stift und mit der Maus, und ich brauche nur einen Code dafür.

Bei der Tastatur lese ich `event.code` statt `keyCode` aus. `keyCode` gilt als veraltet, und mit `event.code` bleiben die Tasten auch bei einer anderen Tastaturbelegung dieselben.

Die Höhe des Spiels passe ich nur mit CSS an (`100dvh`), nicht mit der Funktion `checkOrientation`. Dadurch brauche ich dafür kein Skript. Ich habe das nicht in Opera getestet, dort kann es also anders aussehen.

Wenn beim Zeichnen ein Bild nicht geladen ist, fange ich den Fehler nicht mit `try … catch` ab. Ich prüfe vorher, ob das Bild geladen ist, und zeichne es sonst gar nicht erst.

Das Titelbild nutzt `contain` statt `cover`, damit der Titel auf keinem Bildschirmformat abgeschnitten wird.
