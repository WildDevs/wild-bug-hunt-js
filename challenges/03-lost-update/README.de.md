# 03: Der Zähler verliert Updates

## Szenario

`Counter` liest einen Wert, addiert eins und schreibt ihn zurück. Ein einzelnes
Increment funktioniert. Bei gleichzeitigen Anfragen lesen mehrere Increments
denselben Startwert und überschreiben sich gegenseitig. Der Endwert ist zu
niedrig.

## Aufgabe

Repariere `src/counter.js`, sodass jedes erfolgreiche Increment genau einmal
zählt, auch wenn viele Increments gleichzeitig laufen.

Ändere die Tests nicht. Sequenzielle Increments müssen weiterhin funktionieren.
Der Store ist absichtlich asynchron. Eine synchrone Zuweisung würde das Problem
verstecken, statt die Nebenläufigkeit zu lösen.

## Start

```bash
npm run check -- 03-lost-update
```

## Erwartetes Verhalten

- Zwei gleichzeitige Increments ergeben den Wert 2.
- Zehn gleichzeitige Increments ergeben den Wert 10.
- Sequenzielle Increments funktionieren weiterhin.
- Jedes Increment trägt genau eine Änderung bei.

## Hinweis

```bash
npm run hint -- 03-lost-update
```
