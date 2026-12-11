# 07: Der Bericht ist einen Tag zu spät

## Szenario

Ein Reporting-Job gruppiert Ereignisse nach Kalendertag in einer angegebenen
Zeitzone. Er verwendet das UTC-Datum aus `toISOString`, deshalb wird ein
Ereignis um 00:30 in Berlin dem Vortag zugeordnet.

## Aufgabe

Repariere `src/days.js`, sodass der Tagesschlüssel in der angeforderten
Zeitzone berechnet wird.

Ändere die Tests nicht. Reihenfolge und Form der Gruppierung bleiben gleich.

## Start

```bash
npm run check -- 07-timezone-boundary
```

## Erwartetes Verhalten

- `2026-01-01T23:30:00Z` ist in `Europe/Berlin` der `2026-01-02`.
- `2026-01-01T22:30:00Z` ist in `Europe/Berlin` der `2026-01-01`.
- Ereignisse werden unter ihrem lokalen Tag gruppiert.

## Hinweis

```bash
npm run hint -- 07-timezone-boundary
```
