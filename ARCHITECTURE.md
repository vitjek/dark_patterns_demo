# Digital Forensic Lab Architecture

## 2026-02-10 · Funnel-First Flow
- **Global layout**: `App` renders the grid backdrop, gated overlays (Consent + Enrollment), hero, a linear funnel deck, and the Quellen/Glossar block inside the lab container.
- **Hard gating**: `ConsentWall` blocks access until “Alles akzeptieren” or deep “Daten minimieren” is reached; `EnrollmentGate` enforces full account creation before the funnel is accessible.
- **Funnel logic**: `FunnelDeck` replaces the previous pattern carousel. It enforces stepwise progression (Lockvogel → Bait & Switch → Druck/Confirmshaming → Hidden Costs → Roach Motel) with a locked stepper and CTA-triggered progression.
- **State model**: All state is kept in React (no `localStorage`), including gating, step progress, timers, and cancellation maze status.

## 2026-02-01 · React/Tailwind Single-Page
- **Runtime-only stack**: `index.html` bootstraps React 18 + Framer Motion via CDN modules while CSS is compiled ahead-of-time with the Tailwind CLI. The page is still fully static—only a lightweight `npm run build:css` step is required after code changes.
- **JSX-less rendering**: Because we run React directly in the browser, `script.js` uses the `htm` helper bound to `React.createElement` to stay fully ESM-compatible without a build step while retaining JSX-like ergonomics. Framer Motion is imported with `?deps=react@18.2.0,react-dom@18.2.0` so all hooks share the same React instance and avoid invalid-hook runtime errors.
- **Global layout**: `App` (script.js) renders the parallax grid backdrop, the immersive hero, and the funnel content within a centered container to preserve the clinical lab composition.
- **Design tokens & fonts**: `tailwind.config.js` defines the Lab palette (background/grid/border/electric blue/warning), typography stacks (Inter + JetBrains Mono), and `shadow-card`. Shared handcrafted utilities (grid, scan lines, oscilloscope grid, pulse, HUD overlays, chromatic glow) live in `src/styles/lab.css`, which also declares local `@font-face` rules pointing at `assets/fonts/…`.

## Styling & Tooling
- Run `npm run build:css` to compile Tailwind from `src/styles/lab.css` into the production `styles.css`. Use `npm run watch:css` for local iteration.
- `index.html` preloads Inter + JetBrains Mono regular weights from `assets/fonts` so typography renders consistently offline; heavier weights load via the compiled CSS.
- Tailwind purges class usage based on `index.html` + `script.js`. Update `tailwind.config.js` if you add new template files.

## Modules (script.js)
- `GridBackdrop` + `useParallax`: fixed SVG-like grid running via CSS gradients with scroll-linked offset for subtle motion.
- `IntroOverlay`: Three.js-driven hero overlay that animates a plane mesh until the user dismisses it.
- `ConsentWall` & `EnrollmentGate`: blocking overlays that enforce consent and account creation.
- `FunnelDeck` + `FunnelStepper`: linear, locked progression through the five funnel steps with CTA-driven advancement.
- `Hero`: lab intro with CTA that jumps directly into the funnel.
- `SourcesSection` & `SiteFooter`: Quellen/Glossar block and footer CTA, still wrapped in the lab’s clinical card aesthetic.

## Extension Guidelines
- Add new patterns by creating additional modules in `script.js`, then referencing them in `App`. Reuse Tailwind tokens + helper components to maintain visual consistency.
- Keep new prompts/UX protocols under `prompts/*.md` and document structural changes here so the lab remains traceable.
