# 06: Der Retry hat doppelt abgebucht

## Szenario

Ein Order-Service wiederholt eine Zahlung, wenn das Gateway in einen Timeout
läuft. Die erste Anfrage hat das Gateway tatsächlich erreicht, aber die Antwort
ging verloren. Der Retry erzeugt eine zweite Abbuchung, weil der
Idempotency-Key den Gateway nie erreicht.

## Aufgabe

Repariere `src/orders.js`, sodass ein Timeout-Retry denselben Idempotency-Key
verwendet.

Ändere die Tests nicht. Der Retry selbst ist in Ordnung. Eine abgelehnte Zahlung
darf nicht wiederholt werden, und nach einem erfolgreichen Retry darf genau
eine Bestellung im Store liegen.

## Start

```bash
npm run check -- 06-retry-duplicate
```

## Erwartetes Verhalten

- Der erste Aufruf läuft in einen Timeout, nachdem das Gateway die Abbuchung
  gesehen hat.
- Der Retry verwendet denselben Idempotency-Key und erhält den ursprünglichen
  Beleg.
- Es gibt nur eine Abbuchung und eine Bestellung.
- Ein anderer Fehler wird nicht wiederholt.

## Hinweis

```bash
npm run hint -- 06-retry-duplicate
```
