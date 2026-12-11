# Wild Bug Hunt: Plan für v0.1

Status: Freigegeben. P0, P1 und P2 umgesetzt: neun Challenges, Validator, CI, Ergebnis- und Share-Tools.

## 1. Ziel

`wild-bug-hunt-js` wird eine kleine, lokale Lernwerkstatt für Debugging. Jede Challenge ist ein winziges, absichtlich kaputtes Projekt mit genau einem Bug und einem fehlschlagenden Test. Der Learner repariert das Projekt, bis die Tests grün sind.

Das Produkt ist kein Kurs, keine Prüfungsplattform und keine Fragenbank. Es ist ein Satz von Übungsprojekten mit eingebautem Feedback.

## 2. Zielgruppe

- Angehende FIAE
- FISI mit Interesse an Scripting und Automation
- Quereinsteiger mit ersten JavaScript-Grundlagen
- Allgemeine IT-Lernende, die Debugging statt nur Syntax üben wollen
- Ausbilder und Mentoren, die kleine Übungen für Reviews oder Workshops brauchen

Voraussetzungen: Terminal, Git-Grundlagen und etwas JavaScript. Kein Docker, kein Cloud-Konto, keine Admin-Rechte.

## 3. Produktform

Ein Repository, viele kleine Challenges. Keine 30 separaten Repositories.

```text
wild-bug-hunt/
  challenges/
    01-pagination-off-by-one/
      README.md
      challenge.json
      hints.md
      src/
      test/
    02-duplicate-slug/
    ...
  scripts/
    bug-hunt.mjs
    validate-content.mjs
  docs/
    plan.md
    authoring.md
    sharing.md
  package.json
  README.md
```

Jede Challenge ist ein eigenständiges Mini-Projekt. Der Learner arbeitet immer nur in einem Ordner.

## 4. Technische Entscheidungen

- Node.js 24 oder neuer
- natives ESM
- `node:test` als Testrunner
- keine Runtime-Dependencies
- kein Build-Schritt
- keine Datenbank
- kein Backend
- keine Telemetrie
- JavaScript in v0.1, TypeScript später nur bei echter Nachfrage

Damit reicht:

```bash
git clone <repo>
cd wild-bug-hunt-js
npm run list
npm run check -- 01-pagination-off-by-one
```

`npm run check` startet die Tests der gewählten Challenge. `npm test` startet alle Challenges und schlägt absichtlich fehl, solange noch Bugs offen sind.

## 5. Anzahl der Projekte

### v0.1

9 Challenges.

- 3 leicht
- 3 mittel
- 3 schwer

Das ist groß genug, um das Format zu zeigen, und klein genug, um jede Challenge wirklich gut zu machen. Neun fertige Challenges sind mehr wert als 30 halbgare.

### Vorher, im Prototyp

3 Challenges, eine pro Schwierigkeitsstufe. Damit werden Format, Testrunner und Teilen-Logik geprüft, bevor neun Inhalte entstehen.

### Später

- v0.2: 18 Challenges, 6 pro Stufe
- v1.0: 27 bis 30 Challenges, nur wenn die ersten 18 eine gute Abschlussquote und brauchbares Feedback zeigen

Nicht nach Anzahl skalieren, bevor die Qualität steht.

## 6. Schwierigkeitsmodell

Schwierigkeit bedeutet nicht mehr Code, sondern mehr Suchraum und weniger direkte Hinweise.

### Leicht

- 10 bis 20 Minuten
- eine Datei oder zwei
- der fehlschlagende Test zeigt direkt auf das Verhalten
- ein Konzept pro Challenge
- keine versteckten Nebenbedingungen

### Mittel

- 30 bis 60 Minuten
- zwei bis vier Dateien
- async, Zustand, Validierung oder HTTP
- der Test beschreibt das Ergebnis, nicht die Ursache
- mindestens zwei plausible Lösungswege

### Schwer

- 60 bis 120 Minuten
- mehrere Schichten oder ein irreführendes Symptom
- genau eine Root Cause
- der Learner muss den Fehler erst eingrenzen
- keine absichtlichen Zeitfallen und keine unklaren Anforderungen

Harte Challenges sind tiefer, nicht gemeiner.

## 7. Die neun Challenges für v0.1

### Leicht

1. `pagination-off-by-one`
   Die letzte Seite einer Liste verliert ein Element. Konzepte: Grenzen, Arrays, Tests.

2. `duplicate-slug`
   Großschreibung und Umlaute erzeugen doppelte Slugs. Konzepte: Normalisierung, Strings, Validierung.

3. `wrong-status-code`
   Eine ungültige Eingabe führt zu 500 statt 400. Konzepte: Fehlerklassen, HTTP, Statuscodes.

### Mittel

4. `cache-race`
   Zwei gleichzeitige Anfragen füllen denselben Cache und liefern einen veralteten Wert. Konzepte: Promises, Async, Cache, Nebenläufigkeit.

5. `retry-duplicate`
   Ein Timeout wird wiederholt und erzeugt dabei einen zweiten Datensatz. Konzepte: Retry, Idempotenz, Zustand.

6. `timezone-boundary`
   Ein Tagesbericht ordnet einen Datensatz dem falschen Tag zu. Konzepte: Date, Zeitzonen, Grenzen.

### Schwer

7. `lost-update`
   Zwei gleichzeitige Änderungen überschreiben sich gegenseitig. Konzepte: atomare Updates, Transaktionen, Sperren.

8. `partial-transaction`
   Ein Fehler in der Mitte lässt Daten halb geschrieben zurück. Konzepte: Transaktionen, Fehlerpfade, Rollback.

9. `auth-after-write`
   Eine Berechtigungsprüfung kommt nach der Änderung. Konzepte: Authorization, Reihenfolge, Seiteneffekte.

Jede Challenge bekommt:

- `README.md` mit Szenario, erwartetem Verhalten und Startbefehl
- `challenge.json` mit ID, Level, Konzepten, geschätzter Zeit und Bug-Klasse
- `hints.md` mit genau drei Hinweisen
- sichtbare Tests
- eine Referenzlösung im separaten Branch `solutions`, nicht auf `main`

## 8. Regeln für guten Content

- Genau eine Root Cause pro Challenge.
- Die Tests sind korrekt. Der Bug sitzt im Produktionscode, nicht im Test.
- Keine Netzwerk-, Zeit- oder Zufallsabhängigkeit in Tests.
- Keine externe API, keine Datenbank, kein Docker.
- Keine sicherheitskritischen Exploits, die echten Schaden anrichten können.
- Keine Challenge ohne Referenzlösung und ohne mindestens einen Review.
- Keine versteckten Tests in v0.1. Der Learner sieht, was geprüft wird.
- Hinweise erklären Konzepte, nicht die Lösung.
- Jede Challenge ist in unter 200 Zeilen Produktionscode verständlich.
- Deutsch und Englisch in der Dokumentation, Code und Kommentare auf Englisch.

## 9. Ergebnis teilen

Teilen ist lokal und freiwillig. Kein Konto, kein Upload, kein Leaderboard in v0.1.

### Lokales Ergebnis

`npm run result` erzeugt:

```text
.bug-hunt/result.json
.bug-hunt/result.md
.bug-hunt/result.svg
```

`result.md` enthält nur:

- abgeschlossene Challenges
- Schwierigkeitsstufe
- benötigte Zeit
- verwendete Hinweise
- keine persönlichen Daten

`result.svg` ist ein kleines Badge für ein Portfolio oder eine README.

### Share-Text

`npm run share` gibt einen kopierbaren Text aus, zum Beispiel:

```text
Wild Bug Hunt
6/9 fixed
Easy 3/3, Medium 2/3, Hard 1/3
Hints used: 4
```

Der Learner entscheidet selbst, ob und wo er das postet. Es gibt keinen Auto-Post.

### Solution Writeup

Zu jeder Challenge gehört eine Vorlage `SOLUTION.md`:

```text
Challenge:
Symptom:
Root cause:
Fix:
Test:
What I learned:
```

Das ist der eigentliche Portfolio-Nachweis. Der Patch allein zeigt nicht, ob der Learner das Problem verstanden hat.

### Community

- Discord-Kanal `#bug-hunt`
- wöchentliche Challenge
- Spoiler-Tags für Lösungen
- Lösung frühestens nach sieben Tagen offen posten
- ein Format für Ergebnis und Lernpunkt, kein Vergleich über Leaderboards

### Optional später

Ein `submit`-Befehl könnte einen Patch und ein Writeup als PR einreichen. Das kommt erst, wenn das Repo öffentlich ist und die ersten neun Challenges stabil laufen. Kein Backend, keine Konten.

## 10. CLI und Dateien

Geplante Befehle:

```bash
npm run list
npm run check -- <slug>
npm run hint -- <slug>
npm run result
npm run share
npm run validate
npm run reset -- <slug>
```

- `list`: Challenges, Level und Status
- `check`: Tests einer Challenge
- `hint`: nächster Hinweis, maximal drei
- `result`: Ergebnisdateien erzeugen
- `share`: Text für Discord oder Portfolio ausgeben
- `validate`: Content-Struktur prüfen, für Maintainer
- `reset`: Challenge auf den Ausgangszustand zurücksetzen, nur mit Bestätigung

Der Fortschritt liegt in `.bug-hunt/progress.json` und wird nicht committed.

## 11. Phasen

### P0: Entscheidungen und Prototyp

- Repo-Ort und Sichtbarkeit festlegen
- drei Challenges bauen, eine pro Level
- CLI für `list`, `check`, `hint`
- Testlauf auf einem frischen Checkout

Abnahme: Jede der drei Challenges schlägt zuerst fehl und wird mit der Referenzlösung grün. Keine Dependencies, kein Netzwerk.

### P1: Neun Challenges

- sechs weitere Challenges
- `challenge.json` und `hints.md` für alle
- Content-Validator
- README, CONTRIBUTING und Authoring-Guide
- CI, die alle Referenzlösungen prüft

Abnahme: 9 von 9 Challenges sind auf `main` kaputt und im `solutions`-Branch grün. Alle Tests laufen unter Node 24 stabil.

### P2: Teilen

- `result`, `share` und `SOLUTION.md`
- Discord-Format
- Portfolio-Anleitung

Abnahme: Ein Learner kann ohne Konto ein Ergebnis erzeugen und in Discord oder ein Portfolio übernehmen. Keine Telemetrie.

### P3: Externer Test

- drei bis fünf Lernende testen
- beobachten, wo sie hängen
- Hinweise und Zeitangaben korrigieren
- erste Challenge gegebenenfalls ersetzen

Abnahme: Mindestens drei externe Lernende schließen drei Challenges ab und können ihren Root Cause erklären.

### P4: Ausbau

- 18 Challenges
- optional weitere Sprache oder TypeScript-Paket
- optional `submit`-Flow

Nicht vor P3 starten.

## 12. Offene Entscheidungen

E1: Repo-Ort und Sichtbarkeit
Empfehlung: Gitea `WildDevs/wild-bug-hunt-js`, privat. Öffentlich nur nach ausdrücklicher Freigabe. GitHub nur, wenn ausdrücklich gewünscht.

E2: Sprache
Empfehlung: v0.1 nur JavaScript. TypeScript oder Python als separates Paket später.

E3: Lösungen
Empfehlung: separater Branch `solutions`, nicht auf `main`. Kein Lösungspatch in der ersten README.

E4: Teilen
Empfehlung: lokal und Discord, kein Backend, keine Konten, kein Leaderboard.

E5: Lizenz
Empfehlung: MIT für Code und Challenge-Texte, damit Contributions einfach bleiben.

## 13. Nicht im Scope

- IHK-Aufgaben oder Prüfungsfragen
- Fragenbank oder Multiple-Choice-Trainer
- Accounts, Login, Cloud-Sync
- Leaderboard oder Ranglisten
- KI-Bewertung
- Docker oder Homelab
- mehrere Programmiersprachen in v0.1
- ein Frontend in v0.1

## 14. Definition of Done für v0.1

- 9 Challenges, 3 pro Schwierigkeitsstufe
- jede Challenge hat genau einen Bug
- jede Challenge hat sichtbare Tests und drei Hinweise
- jede Referenzlösung ist grün
- `npm run check` funktioniert auf einem frischen Checkout
- `npm run result` und `npm run share` funktionieren ohne Netzwerk
- README erklärt Start, Ablauf und Teilen
- Content-Validator und CI sind grün
- mindestens drei externe Lernende haben das Format getestet
