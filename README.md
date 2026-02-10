# Dark-Pattern-Lab

Eine statische, frontend-only Demo zum Thema **Dark Patterns in EU-Onlineshops**. Die Seite inszeniert einen geführten Sales-Funnel, der Nutzer durch gezielte Reibungspunkte und psychologische Trigger zur Conversion drängt.

## Features

- Blocking Overlays: Cookie-Wall + Forced Enrollment sperren den Zugang
- Bait-&-Switch-Logik (Lockvogelpreis → teureres Upgrade)
- Künstliche Verknappung mit Countdown + Confirmshaming-Opt-in
- Hidden Costs: automatisch hinzugefügte Service-Pauschale im letzten Schritt
- Roach Motel: Kündigungslabyrinth mit versteckten Abbruchpfaden
- Linearer Stepper mit gesperrten Schritten und Fortschrittslogik
- Produktvisuals: Lege eigene Bilder in `assets/images/` ab und ersetze die Platzhalter-Dateien (z.B. `voltrush-sneaker.jpg`)
- Quellen- und Glossarbereich zur schnellen Einordnung

## Nutzung

1. Repository klonen oder herunterladen.
2. Optional eigene Produktbilder als JPG/PNG in `assets/images/` ablegen. Erwartete Dateinamen:
   - `voltrush-sneaker.jpg`
   - `pulseone-smartwatch.jpg`
   - `ecoclean-box.jpg`
   - `streamflix-dashboard.jpg`
   - `nordictrail-rucksack.jpg`
   - `glowskin-serum.jpg`
   - `fitplus-club.jpg`
   - `lumen-smart-home.jpg`
3. `index.html` in einem Browser öffnen – kein Build-Schritt für das JS notwendig.
4. Optional: Wenn `src/styles/lab.css` geändert wird, `npm run build:css` ausführen.
5. Optional: Für GitHub Pages einfach das Repository veröffentlichen; die statischen Assets (`index.html`, `styles.css`, `script.js`) reichen aus.

Alle Interaktionen laufen rein im Browser und werden ausschließlich über React State gesteuert.
