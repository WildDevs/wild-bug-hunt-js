# 08: Die fehlgeschlagene Überweisung behielt die Abbuchung

## Szenario

Ein Transfer-Service belastet das Quellkonto, wartet auf eine nachgelagerte
Prüfung und schreibt den Betrag dann dem Zielkonto gut. Wenn die Prüfung die
Überweisung ablehnt, bleibt die Belastung stehen. Der Kunde verliert Geld bei
einer fehlgeschlagenen Operation.

## Aufgabe

Repariere `src/transfers.js`, sodass eine abgelehnte Überweisung beide Konten
im ursprünglichen Zustand lässt.

Ändere die Tests nicht. Der erfolgreiche Pfad muss weiterhin funktionieren.

## Start

```bash
npm run check -- 08-partial-transaction
```

## Erwartetes Verhalten

- Eine gültige Überweisung aktualisiert Quell- und Zielkonto genau einmal.
- Eine Überweisung über dem Limit wird abgelehnt.
- Nach der Ablehnung ist der Kontostand der Quelle unverändert.
- Zielkonto und unbeteiligte Konten bleiben unverändert.

## Hinweis

```bash
npm run hint -- 08-partial-transaction
```
