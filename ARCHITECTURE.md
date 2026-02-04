# Digital Forensic Lab Architecture

## 2026-02-01 · React/Tailwind Single-Page
- **Runtime-only stack**: `index.html` bootstraps React 18 + Framer Motion via CDN modules while CSS is compiled ahead-of-time with the Tailwind CLI. The page is still fully static—only a lightweight `npm run build:css` step is required after code changes.
- **JSX-less rendering**: Because we run React directly in the browser, `script.js` uses the `htm` helper bound to `React.createElement` to stay fully ESM-compatible without a build step while retaining JSX-like ergonomics. Framer Motion is imported with `?deps=react@18.2.0,react-dom@18.2.0` so all hooks share the same React instance and avoid invalid-hook runtime errors.
- **Global layout**: `App` (script.js) renders the parallax grid backdrop, the immersive hero, the fully featured slide deck, Quellen/Glossar block, and the Pattern Index within a centered container to preserve the clinical lab composition—no separate X-Ray section required anymore.
- **Design tokens & fonts**: `tailwind.config.js` defines the Lab palette (background/grid/border/electric blue/warning), typography stacks (Inter + JetBrains Mono), and `shadow-card`. Shared handcrafted utilities (grid, scan lines, oscilloscope grid, pulse, HUD overlays, chromatic glow) live in `src/styles/lab.css`, which also declares local `@font-face` rules pointing at `assets/fonts/…`.

## Styling & Tooling
- Run `npm run build:css` to compile Tailwind from `src/styles/lab.css` into the production `styles.css`. Use `npm run watch:css` for local iteration.
- `index.html` preloads Inter + JetBrains Mono regular weights from `assets/fonts` so typography renders consistently offline; heavier weights load via the compiled CSS.
- Tailwind purges class usage based on `index.html` + `script.js`. Update `tailwind.config.js` if you add new template files.

## Modules (script.js)
- `GridBackdrop` + `useParallax`: fixed SVG-like grid running via CSS gradients with scroll-linked offset for subtle motion.
- `IntroOverlay`: Three.js-driven hero overlay that animates a plane mesh until the user dismisses it, echoing the legacy intro while matching the lab’s palette.
- `TopNav`: sticky navigation (Demos/Index/Quellen) tied to anchors across the single page.
- `Hero`: lab intro with CTA handlers that jump to the pattern deck, open the glossary modal, or scroll to the Pattern Index. Copy now calls out the clickable pattern navigator instead of an X-Ray control room.
- `SlideDeck`: React carousel covering all zehn historischen Patterns. A new `SlideNavigator` renders product-thumbnail cards so every pattern is instantly clickable, and a central slide-state store powers the Fair/Dark toggles plus the intra-demo buttons (e.g., cookie settings, checkout fees, urgency timers).
- `PatternModal`: Framer Motion overlay presenting curated dark-pattern definitions (DP-01, DP-04, DP-07, DP-08).
- `PatternMatrix`: renders the 10-pattern dataset (with brand, product, and imagery from `assets/images`) as interactive cards plus a live detail pane. Clicking a card shows the product visual, telemetry, and mitigation guidance via Framer Motion transitions.
- `SourcesSection` & `SiteFooter`: restyled legacy Quellen/Glossar block plus the footer CTA, now wrapped in the lab’s clinical card aesthetic.

## Extension Guidelines
- Add new patterns by creating additional modules in `script.js`, then referencing them in `App`. Reuse Tailwind tokens + helper components to maintain visual consistency.
- Keep new prompts/UX protocols under `prompts/*.md` and document structural changes here so the lab remains traceable.
