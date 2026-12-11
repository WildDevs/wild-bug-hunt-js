# 09: Die verbotene Änderung landete trotzdem

## Szenario

Ein Document-Service speichert den neuen Inhalt und prüft danach, ob der
Aufrufer das Dokument bearbeiten darf. Eine verbotene Anfrage erhält einen
Fehler, aber die Änderung wurde bereits geschrieben. Die API meldet einen
Fehlschlag, während die Daten den Erfolg zeigen.

## Aufgabe

Repariere `src/documents.js`, sodass die Berechtigung vor jeder Änderung
entschieden wird.

Ändere die Tests nicht. Der Owner und ein Admin müssen das Dokument weiterhin
bearbeiten können.

## Start

```bash
npm run check -- 09-auth-after-write
```

## Erwartetes Verhalten

- Der Owner kann das Dokument bearbeiten.
- Ein Admin kann das Dokument bearbeiten.
- Ein Member, der nicht Owner ist, erhält `forbidden`.
- Eine verbotene Änderung lässt den gespeicherten Inhalt unverändert.

## Hinweis

```bash
npm run hint -- 09-auth-after-write
```
