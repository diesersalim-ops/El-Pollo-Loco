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

## Prüfen (nur Entwicklung, braucht Node und Playwright)
| Befehl | Was er belegt |
|---|---|
| `node pruefen/pruefen.cjs .` | Regeln der Checkliste: Funktionslänge, JSDoc, Dateigröße, Ordner, Leerzeilen, Pfade, Konsole, Farben |
| `node pruefen/seiten.cjs . [--alle-browser]` | Start und Impressum in 10 Größen (320 bis 2560 px, Handy quer, Tablet): Konsole, 404, Balken, Schrift, Tippflächen |
| `node pruefen/spielLogik.cjs . [--alle-browser]` | Spiel mit exakten Ticks: Sammeln, Statusleisten, Treffer, Sprung auf Gegner, Schlafen, Tod, Boss, Sieg, Niederlage, Neustart, Animationen |
| `node pruefen/spielOberflaeche.cjs . [--alle-browser]` | Dialog, Impressum, Mute und Local Storage, Hintergrund ohne Lücken, Touch-Knöpfe, Hochformat-Hinweis, alle Größen |
| `node pruefen/spielBot.cjs .` | Ein Bot spielt das Level: es ist schaffbar und kann verloren gehen |
| `node pruefen/gegenproben.cjs .` | Baut absichtlich Fehler in eine Kopie ein; der passende Test muss rot werden |
| `node werkzeuge/soundsErzeugen.cjs` | Erzeugt die Töne neu |

Im Prüfmodus (`index.html?test=1`) steht `window.epl` bereit (Welt, Ton, Tastatur, `step(n)`); ohne `?test=1` ist nichts davon sichtbar.
