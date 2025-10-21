# BeautySend Auto Website

Eine einfache, statische Landingpage für den mobilen Beauty-Service **BeautySend Auto**. Die Seite lässt sich lokal ansehen und problemlos auf Vercel als statisches Projekt deployen.

## Projektstruktur

```
web/
├── index.html   # Landingpage-Inhalt
├── styles.css   # Gestaltung und Layout
└── script.js    # Kleine Interaktionen (aktuelles Jahr, Button-Feedback)
```

## Lokal entwickeln

Öffne die Datei `index.html` in deinem Browser oder verwende einen einfachen Static-Server:

```bash
npx serve .
```

## Deploy auf Vercel

1. Repository bei Vercel importieren.
2. Als Framework "Other" bzw. "Static" wählen.
3. Build Command leer lassen, Output Directory `.` setzen.
4. Deploy starten – Vercel liefert die statischen Dateien aus.
