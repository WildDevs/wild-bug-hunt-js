# 04: Die API gibt dem Server die Schuld

## Szenario

Ein kleiner User-Endpunkt validiert seine Eingabe. Eine fehlende E-Mail ist ein
Fehler des Clients, aber das aktuelle Fehler-Mapping liefert dafür
`500 Internal Server Error`. Das macht Monitoring laut und verdeckt echte
Serverfehler.

## Aufgabe

Repariere das Fehler-Mapping in `src/users.js`.

Ändere die Tests nicht. Validierungsfehler müssen Client-Fehler werden,
unerwartete Fehler müssen Serverfehler bleiben.

## Start

```bash
npm run check -- 04-wrong-status-code
```

## Erwartetes Verhalten

- Eine fehlende E-Mail liefert Status `400`.
- Eine gültige E-Mail liefert Status `201`.
- Ein unbekannter Fehler liefert Status `500`.

## Hinweis

```bash
npm run hint -- 04-wrong-status-code
```
