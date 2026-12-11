# 05: Zwei Titel, eine URL

## Szenario

Ein kleines Publishing-Tool macht aus Titeln URL-Slugs. Leerzeichen werden
bereits durch Bindestriche ersetzt, aber die Groß- und Kleinschreibung bleibt
erhalten. `Hello World` und `hello world` erzeugen dadurch unterschiedliche
Strings für dieselbe Seite, und die Duplikatprüfung übersieht bestehende Routen.

## Aufgabe

Repariere `src/slug.js`, sodass Slugs vor dem Vergleich normalisiert werden.

Ändere die Tests nicht. Die Suffix-Logik ist in Ordnung, sobald der Basis-Slug
korrekt ist.

## Start

```bash
npm run check -- 05-duplicate-slug
```

## Erwartetes Verhalten

- Aus `Hello World` wird `hello-world`.
- Umgebende Leerzeichen werden entfernt.
- Ein bestehender Slug bekommt `-2`, der nächste `-3`.
- Ein neuer Slug bleibt unverändert.

## Hinweis

```bash
npm run hint -- 05-duplicate-slug
```
