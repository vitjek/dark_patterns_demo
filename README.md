# Dark-Pattern-Lab

Eine statische, frontend-only Demo zum Thema **Dark Patterns in EU-Onlineshops**. Die Seite zeigt zwei Hauptdemos (Cookie-Banner und Mini-Checkout) sowie eine Galerie mit acht weiteren Dark-Pattern-Karten.

## Features

- Cookie-Consent-Vergleich inklusive lokaler Klickzähler (Accept/Reject/Settings)
- Mini-Checkout mit versteckten Gebühren vs. fairer Darstellung, inklusive lokaler Counter
- Pattern-Galerie mit „Fair UX“/„Dark UX“-Toggle, Bias-Boxen und realen Produktbeispielen
- Lineares Demo-Deck (Cookie, Checkout + 8 Patterns) mit globalen Weiter/Zurück-Buttons und Sticky-Navigation
- Quellen- und Glossarbereich zur schnellen Einordnung

## Nutzung

1. Repository klonen oder herunterladen.
2. `index.html` in einem Browser öffnen – kein Build-Schritt notwendig.
3. Optional: Für GitHub Pages einfach das Repository veröffentlichen; die statischen Assets (`index.html`, `styles.css`, `script.js`) reichen aus.

Alle Interaktionen laufen rein im Browser; es wird lediglich `localStorage` verwendet, um die Zähler zu speichern. Ein „Reset“-Button setzt die Werte zurück.
