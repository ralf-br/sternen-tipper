# AGENT.md

## Ziel des Spiels

**Sternen-Tipper** ist ein schnelles, motivierendes Weltraum-Tippspiel für deutsche QWERTZ-Tastaturen – optimiert für Kinder (im **Kind-Modus** ohne Groß-/Kleinschreibung und mit ruhigem Grundtempo) sowie für schnelle Tipper (im **Erwachsenen-Modus** mit exakter Groß-/Kleinschreibung und zügigem Gegner-Nachschub).

Live-Version: https://brunners.de/spiele/sternen-tipper/

## Regeln für die Zusammenarbeit

- **Sprache und Ton:** Antworte dem Nutzer auf Deutsch in einem freundlichen, klaren Ton ohne unnötigen Fachjargon.
- **Einfache und schnelle Technik:** Halte das Spiel als schlanke Web-App (`index.html`, `style.css`, `game.js`, `public/`) ohne schwere Laufzeit-Frameworks, sodass es auch auf älterer Hardware und Mobilgeräten flüssig läuft.
- **Deutsche Tastaturen (QWERTZ):** Nutze für Hardware-Tastatureingaben immer `event.key` (statt `event.code`), damit `Ä`, `Ö`, `Ü`, `ß`, `Z` und `Y` zuverlässig funktionieren.
- **Relative Pfade:** Alle Verweise auf Skripte, Styles, Icons und Assets müssen relativ (`./...`, `base: './'` in `vite.config.ts`) bleiben, da das Spiel unter dem Unterverzeichnis `/spiele/sternen-tipper/` gehostet wird.

## Aktueller Stand der App

- **12 Level:**
  - Level 1–5: Buchstabenreihen der deutschen Tastatur (Grundreihe bis alle Buchstaben inkl. `Ä`, `Ö`, `Ü`, `ß`).
  - Level 6–7: 2- und 3-Buchstaben-Silben und Mini-Wörter (jeweils 100 Einträge im Pool).
  - Level 8–11: 4-Buchstaben-Wörter, *Tiere & Natur*, *Abenteuer* und *Hyper-Wörter* (jeweils 100 Wörter im gemischten Queue-System).
  - Level 12: Endgegner *Kosmokrator*, der nach jedem gelösten Wort 3–5 Satelliten abfeuert.
  - Noch nicht freigeschaltete Level werden im Startmenü ausgeblendet; Raumschiffe fliegen 20 % schneller als Steine.
- **Adaptiver Gegner-Nachschub:** Solange weniger als 2 Gegner aktiv sind, rücken neue Ziele schnell direkt unter der Leiste nach (bei Wörtern schon beim ersten Treffer); ab 2 sichtbaren Gegnern spawnen weitere Ziele ruhiger hinter der oberen Leiste.
- **Spielerprofile & Rangliste:** Lokale Speicherung im Browser (`localStorage`) mit Sortierung nach Name oder Gesamthighscore sowie sicherer Lösch-Bestätigung (mobil per Gedrückthalten oder „Verwalten“, am Desktop zusätzlich über „×“ und Papierkorb-Symbol).
- **Mobile Unterstützung:** Native Bildschirmtastatur über ein verstecktes Passwort-Eingabefeld (`#mobile-text-input`) ohne störende Wortvorschläge, dynamisches `visualViewport`-Spielfeld und Web Audio API Retro-Sounds.
- **Build & Deployment:** Vite-Build nach `dist/` und automatisches SFTP-Deployment per GitHub Actions (`.github/workflows/deploy.yml`).
