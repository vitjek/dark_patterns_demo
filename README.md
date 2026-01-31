# Dark-Pattern-Lab

Eine statische, frontend-only Demo zum Thema **Dark Patterns in EU-Onlineshops**. Die Seite zeigt zwei Hauptdemos (Cookie-Banner und Mini-Checkout) sowie eine Galerie mit acht weiteren Dark-Pattern-Karten.

## Features

- Cookie-Consent-Vergleich inklusive lokaler Klickzähler (Accept/Reject/Settings)
- Mini-Checkout mit versteckten Gebühren vs. fairer Darstellung, inklusive lokaler Counter
- Pattern-Galerie mit „Fair UX“/„Dark UX“-Toggle, Bias-Boxen und realen Produktbeispielen
- Lineares Demo-Deck (Cookie, Checkout + 8 Patterns) mit globalen Weiter/Zurück-Buttons und Sticky-Navigation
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
3. `index.html` in einem Browser öffnen – kein Build-Schritt notwendig.
3. Optional: Für GitHub Pages einfach das Repository veröffentlichen; die statischen Assets (`index.html`, `styles.css`, `script.js`) reichen aus.

Alle Interaktionen laufen rein im Browser; es wird lediglich `localStorage` verwendet, um die Zähler zu speichern. Ein „Reset“-Button setzt die Werte zurück.
