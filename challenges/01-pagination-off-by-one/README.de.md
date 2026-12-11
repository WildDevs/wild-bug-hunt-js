# 01: Die letzte Seite ist zu kurz

## Szenario

Ein kleiner Listen-Endpunkt liefert Elemente in Seiten. Die Tests erwarten, dass
jede Seite bis zu zwei Elemente enthält. Im Moment verliert schon die erste
Seite ihr letztes Element, und die letzte Seite verliert das letzte Element
komplett.

## Aufgabe

Repariere die Pagination in `src/pagination.js`.

Ändere die Tests nicht. Ändere so wenig Produktionscode wie möglich, damit das
Verhalten korrekt wird.

## Start

```bash
npm run check -- 01-pagination-off-by-one
```

## Erwartetes Verhalten

- Seite 1 von fünf Elementen mit Größe 2 liefert die ersten zwei Elemente.
- Seite 2 liefert die nächsten zwei Elemente.
- Seite 3 liefert das letzte Element.
- Eine Seite hinter dem Ende liefert ein leeres Array.

## Hinweis

Wenn du feststeckst, blende einen Hinweis nach dem anderen ein:

```bash
npm run hint -- 01-pagination-off-by-one
```
