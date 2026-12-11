# 02: Zwei Anfragen, ein Ladevorgang

## Szenario

`ValueCache` soll einen Wert einmal laden und danach wiederverwenden. Bei
gleichzeitigen Anfragen können zwei Aufrufer den Cache verfehlen, bevor einer
den Wert speichert. Dann rufen beide den Loader auf und erhalten möglicherweise
verschiedene Werte.

## Aufgabe

Repariere `src/cache.js`, sodass gleichzeitige Fehlschläge denselben laufenden
Ladevorgang teilen.

Ändere die Tests nicht. Der Cache muss weiterhin verschiedene Keys unabhängig
behandeln und spätere Reads aus dem Cache bedienen.

## Start

```bash
npm run check -- 02-cache-race
```

## Erwartetes Verhalten

- Zwei gleichzeitige Reads auf denselben fehlenden Key rufen den Loader einmal auf.
- Beide Aufrufer erhalten denselben Wert.
- Ein späterer Read ruft den Loader nicht erneut auf.
- Verschiedene Keys werden weiterhin unabhängig geladen.

## Hinweis

```bash
npm run hint -- 02-cache-race
```
