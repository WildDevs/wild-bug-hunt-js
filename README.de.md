# Wild Bug Hunt: JavaScript

Eine lokale Debugging-Werkstatt für Entwickler. Jede Challenge ist ein kleines,
absichtlich kaputtes Projekt mit genau einem Bug und einem fehlschlagenden Test.
Repariere den Code, bis die Tests grün sind.

Kein Konto, keine Cloud, kein Docker. Node.js 24 und ein Terminal reichen.

Alle Sprach-Tracks stehen im [Wild-Bug-Hunt-Hub](https://git.wild-devs.net/WildDevs/wild-bug-hunt).

## Schnellstart

```bash
git clone <repo>
cd wild-bug-hunt-js
npm run list
npm run check -- 01-pagination-off-by-one
```

Es gibt keinen Installationsschritt. Das Projekt hat keine Runtime-Dependencies.

## Befehle

```bash
npm run list                 # Challenges und lokalen Status anzeigen
npm run check -- <slug>      # Tests einer Challenge ausführen
npm run hint -- <slug>       # den nächsten Hinweis einblenden
npm run result               # JSON-, Markdown- und SVG-Ergebnis schreiben
npm run share                # kopierbaren Ergebnisblock ausgeben
npm run solution -- <slug>   # SOLUTION.md für das Writeup anlegen
npm test                     # alle Challenges ausführen
npm run validate             # Struktur der Challenges prüfen
```

`npm test` schlägt auf einem frischen Checkout absichtlich fehl. Jede Challenge
startet mit mindestens einem roten Test. Das ist die Übung.

## Ergebnis teilen

`npm run result` schreibt:

```text
.bug-hunt/result.json
.bug-hunt/result.md
.bug-hunt/result.svg
```

Die Dateien enthalten Status, Level, verwendete Hinweise und die benötigte Zeit.
Sie enthalten keine persönlichen Daten. Das SVG funktioniert als kleines Badge
für ein Portfolio oder eine README.

`npm run share` gibt einen kurzen Textblock für Discord oder ein Portfolio aus.
Es wird nichts hochgeladen. `npm run solution -- <slug>` legt eine `SOLUTION.md`
im Challenge-Ordner an, damit der Learner Root Cause, Fix und Lernpunkt
erklären kann. Das Discord-Format steht in
[docs/sharing.md](docs/sharing.md).

## Challenges

| Level | Challenge | Fokus |
| --- | --- | --- |
| Leicht | `01-pagination-off-by-one` | Grenzen, Arrays, Tests |
| Leicht | `04-wrong-status-code` | HTTP, Fehler, Statuscodes |
| Leicht | `05-duplicate-slug` | Strings, Normalisierung, Validierung |
| Mittel | `02-cache-race` | Promises, Async, Cache |
| Mittel | `06-retry-duplicate` | Retries, Idempotenz, Zustand |
| Mittel | `07-timezone-boundary` | Datum, Zeitzonen, Reporting |
| Schwer | `03-lost-update` | Nebenläufigkeit, Zustand, Atomarität |
| Schwer | `08-partial-transaction` | Transaktionen, Rollback, Fehlerpfade |
| Schwer | `09-auth-after-write` | Authorization, Seiteneffekte, Reihenfolge |

Jede Challenge enthält:

- ein kurzes Szenario
- eine fehlschlagende Testsuite
- drei Hinweise
- eine `challenge.json` mit Level und Konzepten
- eine Referenzlösung im Branch `solutions`

## So funktioniert es

Arbeite immer nur an einer Challenge. Lies das Szenario, starte die Tests,
formuliere eine Vermutung und ändere so wenig Code wie möglich, um sie zu
prüfen. Ändere die Tests nicht. Es geht um die Root Cause, nicht darum, die
Ausgabe grün aussehen zu lassen.

Die Tests sind deterministisch. Sie nutzen kein Netzwerk, keine Uhr und keine
Zufallswerte. Wenn ein Test fehlschlägt, liegt der Fehler im Projekt.

## Lizenz

MIT. Siehe [LICENSE](LICENSE).
