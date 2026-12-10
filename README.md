# Sternen-Tipper

Ein schnelles Weltraum-Tippspiel für Kinder und Erwachsene – optimiert für deutsche QWERTZ-Tastaturen (inklusive `Ä`, `Ö`, `Ü`, `ß`, `Z` und `Y`) sowie Smartphones.

**[Live spielen: brunners.de/spiele/sternen-tipper/](https://brunners.de/spiele/sternen-tipper/)**

## Features

- **12 aufeinander aufbauende Level:** Von der Grundreihe (`A S D F J K L Ö`) über alle Buchstaben, 2- und 3-Buchstaben-Silben/Wörter bis hin zu langen Profi-Wörtern und dem Endgegner *Kosmokrator*.
- **Kind- & Erwachsenen-Modus:** Im Kind-Modus spielt Groß-/Kleinschreibung keine Rolle; im Erwachsenen-Modus zählt exakte Groß- und Kleinschreibung.
- **Lokale Spielerprofile & Rangliste:** Fortschritt, Highscores und freigeschaltete Level werden lokal im Browser (`localStorage`) pro Spielername gespeichert und lassen sich auch gezielt wieder löschen.
- **Desktop & Mobil:** Läuft flüssig mit Hardware-Tastatur (`event.key` für echtes QWERTZ) sowie mobil über eine schlanke native Tastatur-Erfassung.
- **Retro-Sound ohne externe Assets:** Alle Laser-, Treffer- und Explosionssounds werden direkt über die Web Audio API erzeugt.

## Lokal starten

```bash
npm install
npm run dev
```

Für einen Produktions-Build (mit relativen Pfaden für Unterverzeichnisse):

```bash
npm run build
```

Die fertigen statischen Dateien landen in `dist/`.
