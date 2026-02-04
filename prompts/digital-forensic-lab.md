# Digital Forensic Lab Brief · 2026-02-01

- **Identity**: clinical "Digital Forensic Lab" vibe on #FBFBFB with 0.5px #E5E5E5 grid (40px), Inter for heads, JetBrains Mono for labels, sharp 1px #D1D1D1 borders, Electric Blue accents (#007AFF) and Deep Orange warning (#FF4500).
- **Layout**: replicate the legacy Dark-Pattern carousel structure (intro overlay → hero → 10-slide deck → Quellen/Glossar → Pattern Index) but apply the new lab styling.
- **Interactions**: every Fair/Dark demo button must modify the UI (toggle settings, recalc totals, reveal hidden flows, etc.) instead of acting as a no-op. No LocalStorage allowed.
- **Navigation**: add an always-visible slide navigator that uses the product imagery from `assets/images` so each pattern is directly clickable in addition to the Prev/Next controls.
- **Scope guardrails**: retire the standalone X-Ray module (scan lines, oscilloscope, etc.) and focus effort on the pattern deck + index. Keep Three.js intro + Tailwind utilities intact.
