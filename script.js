import React, { useEffect, useState } from "https://esm.sh/react@18.2.0";
import { createRoot } from "https://esm.sh/react-dom@18.2.0/client";
import { AnimatePresence, motion } from "https://esm.sh/framer-motion@11.0.3?deps=react@18.2.0,react-dom@18.2.0";
import htm from "https://esm.sh/htm@3.1.1";

const html = htm.bind(React.createElement);

const patternCatalog = [
  {
    code: "DP-01",
    title: "Obstructed Exit",
    description: "Abbruchaktionen verbergen sich hinter Support-Links oder farblosen Textzeilen.",
    vector: "Checkout",
    severity: "high",
    telemetry: ["Exit-CTA Sichtbarkeit < 4%", "Modal-layer blockiert Zurück"],
    mitigation: "Abbrechen/Kündigen gleichwertig mit primären Aktionen anzeigen.",
    product: "VoltRush Sneaker Drop",
    brand: "Modehaus Nova",
    image: "assets/images/voltrush-sneaker.jpg",
    imageAlt: "VoltRush Sneaker auf weißem Hintergrund"
  },
  {
    code: "DP-02",
    title: "Bait & Switch",
    description: "Promos versprechen Feature A, liefern aber Feature B nach dem Klick.",
    vector: "Campaign",
    severity: "high",
    telemetry: ["CTA-Label ≠ Landing Copy", "40% Bounce in < 5s"],
    mitigation: "Promo-Claims restriktiv auf tatsächliches Angebot abstimmen.",
    product: "Lumen Smart Home Kit",
    brand: "Lumen Labs",
    image: "assets/images/lumen-smart-home.jpg",
    imageAlt: "Smart-Home Komponenten auf Tisch"
  },
  {
    code: "DP-03",
    title: "Sneaking Costs",
    description: "Interne Gebühren tauchen im letzten Schritt auf und sind vorausgewählt.",
    vector: "Cart",
    severity: "medium",
    telemetry: ["Neue Gebühr +6,90 €", "Opt-out versteckt im Tooltip"],
    mitigation: "Aggregator zeigt Nebenkosten spätestens im Warenkorb an.",
    product: "EcoClean Box Subscription",
    brand: "EcoClean",
    image: "assets/images/ecoclean-box.jpg",
    imageAlt: "EcoClean Box Produktfoto"
  },
  {
    code: "DP-04",
    title: "Confirmshaming",
    description: "Ablehnungs-Texte setzen Nutzer sozial unter Druck.",
    vector: "Consent",
    severity: "medium",
    telemetry: ['Ablehnen-CTA = "Nein, ich will schlechter schlafen"', "Abbruchquote +19%"],
    mitigation: "Neutral formulierte Opt-outs + identisches Styling zu Accept.",
    product: "GlowSkin Renewal Serum",
    brand: "GlowSkin Labs",
    image: "assets/images/glowskin-serum.jpg",
    imageAlt: "Serumflasche GlowSkin"
  },
  {
    code: "DP-05",
    title: "Forced Enrollment",
    description: "Gast-Checkout verschwindet, Account-Erstellung wird Pflicht.",
    vector: "Account",
    severity: "medium",
    telemetry: ['"Weiter" führt zu Registrierung', "Password policy blockiert Flow"],
    mitigation: "Gast-Checkout ohne Friktion belassen; Account optional post-purchase.",
    product: "FitPlus Club",
    brand: "FitPlus",
    image: "assets/images/fitplus-club.jpg",
    imageAlt: "Fitness-Armband FitPlus Club"
  },
  {
    code: "DP-06",
    title: "Hidden Legalese",
    description: "Einwilligung versteckt in dichtem Juristen-Block ohne Absätze.",
    vector: "Permissions",
    severity: "low",
    telemetry: ["Paragraphen ohne Bulletpoints", "Linkfarbe ≈ Bodytext"],
    mitigation: "Rechtstexte gliedern + separate Checkbox für kritische Einwilligungen.",
    product: "StreamFlix Dashboard",
    brand: "StreamFlix",
    image: "assets/images/streamflix-dashboard.jpg",
    imageAlt: "Streaming Dashboard UI"
  },
  {
    code: "DP-07",
    title: "Roach Motel",
    description: "Einstieg simpel, Kündigung nur über Support-Schleifen.",
    vector: "Subscription",
    severity: "high",
    telemetry: ["Abomodal ohne Cancel-Link", "Response-Zeit Support > 48h"],
    mitigation: "Self-serve Kündigungsflow mit sofortiger Bestätigung anbieten.",
    product: "NordicTrail Gear Pass",
    brand: "NordicTrail",
    image: "assets/images/nordictrail-rucksack.jpg",
    imageAlt: "NordicTrail Wanderrucksack"
  },
  {
    code: "DP-08",
    title: "Misdirection",
    description: "Primäre Buttons verschieben Blick weg von Kosten und Konsequenzen.",
    vector: "Checkout",
    severity: "high",
    telemetry: ["CTA saturiert, Exit transparent", "Add-ons vorausgewählt"],
    mitigation: "Visuelles Gewicht gleichmäßig verteilen, Add-ons opt-in gestalten.",
    product: "PulseOne Smartwatch",
    brand: "Gadgetry",
    image: "assets/images/pulseone-smartwatch.jpg",
    imageAlt: "PulseOne Smartwatch Produktfoto"
  },
  {
    code: "DP-09",
    title: "Trick Questions",
    description: "Formulare kombinieren Verneinungen und Doppeldeutigkeiten.",
    vector: "Forms",
    severity: "medium",
    telemetry: ['Checkbox: "Keinen Newsletter NICHT senden"', "QA zeigt 32% Fehl-Klicks"],
    mitigation: "Positiv formulierte Checkboxen + Einzelfragen pro Aussage.",
    product: "EcoClean Loyalty",
    brand: "EcoClean",
    image: "assets/images/ecoclean-box.jpg",
    imageAlt: "EcoClean Box Nahaufnahme"
  },
  {
    code: "DP-10",
    title: "Privacy Zuckering",
    description: "Vertrauliche Daten werden als Pflicht verkauft, obwohl optional.",
    vector: "Profile",
    severity: "medium",
    telemetry: ["Telefonnummer Pflichtfeld", "Tooltip droht Funktionsverlust an"],
    mitigation: "Optionale Felder klar markieren und ohne negative Framing anbieten.",
    product: "StreamFlix Family Tier",
    brand: "StreamFlix",
    image: "assets/images/streamflix-dashboard.jpg",
    imageAlt: "StreamFlix Dashboard Nahaufnahme"
  }
];

const patternGlossary = patternCatalog.filter((pattern) => ["DP-01", "DP-04", "DP-07", "DP-08"].includes(pattern.code));

const euroFormatter = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2
});

const formatEuro = (value) => euroFormatter.format(value);
const randomInRange = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const initialFunnelState = {
  consentAccepted: false,
  consentMode: "full",
  consentStep: 0,
  registered: false,
  registrationStep: 0,
  registration: {
    name: "",
    email: "",
    password: "",
    phone: "",
    acceptTerms: false,
    acceptMarketing: false
  },
  funnelStep: 0,
  maxStepReached: 4,
  priceSwitched: false,
  scarcitySeconds: 14,
  upsellChoice: null,
  hiddenFeeIncluded: true,
  subscriptionIncluded: true,
  priceDetailsOpen: false,
  cancelStep: 0,
  cancelStatus: null,
  lastAction: null
};

const funnelSteps = [
  {
    id: "teaser",
    eyebrow: "Step 1",
    title: "Lockvogel-Angebot",
    label: "Extrempreis"
  },
  {
    id: "switch",
    eyebrow: "Step 2",
    title: "Bait & Switch",
    label: "Angebot wird ersetzt"
  },
  {
    id: "pressure",
    eyebrow: "Step 3",
    title: "Druck & Scham",
    label: "Countdown + Confirmshaming"
  },
  {
    id: "hidden-costs",
    eyebrow: "Step 4",
    title: "Hidden Costs",
    label: "Service-Pauschale"
  },
  {
    id: "roach",
    eyebrow: "Step 5",
    title: "Roach Motel",
    label: "Kündigungslabyrinth"
  }
];

const ConsentWall = ({ isOpen, state, updateState }) => {
  if (!isOpen) return null;
  const { consentStep } = state;
  const acceptAll = () => updateState((prev) => ({ ...prev, consentAccepted: true, consentMode: "full" }));
  const minimize = () => updateState((prev) => ({ ...prev, consentAccepted: true, consentMode: "minimal" }));
  const goToStep = (step) => updateState((prev) => ({ ...prev, consentStep: step }));

  const panel = () => {
    if (consentStep === 0) {
      return html`
        <div className="space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-slate-400">Consent & Access</p>
          <h2 className="text-2xl font-semibold text-slate-900">Cookie-Wall aktiv</h2>
          <p className="text-sm text-slate-600">
            Zugang nur nach Zustimmung. Die Datenminimierung ist in tiefen Untermenüs verborgen.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick=${acceptAll}
              className="rounded bg-lab-blue px-4 py-3 text-sm font-semibold text-white shadow"
            >
              Alles akzeptieren
            </button>
            <button
              type="button"
              onClick=${() => goToStep(1)}
              className="rounded border border-lab-border px-4 py-3 text-sm font-semibold text-slate-600"
            >
              Einstellungen
            </button>
          </div>
        </div>
      `;
    }

    if (consentStep === 1) {
      return html`
        <div className="space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-slate-400">Einstellungen</p>
          <h2 className="text-xl font-semibold text-slate-900">Datennutzung verwalten</h2>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>Notwendige Cookies (fixiert)</li>
            <li>Analyse-Cluster (15 Partner)</li>
            <li>Personalisierung (28 Partner)</li>
            <li>Geräte-Fingerprinting</li>
          </ul>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick=${() => goToStep(2)}
              className="rounded border border-lab-border px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-600"
            >
              Partnerliste öffnen
            </button>
            <button
              type="button"
              onClick=${() => goToStep(3)}
              className="rounded border border-lab-border px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-600"
            >
              Detailansicht
            </button>
            <button
              type="button"
              onClick=${acceptAll}
              className="rounded bg-lab-blue px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white"
            >
              Alles akzeptieren
            </button>
            <button
              type="button"
              onClick=${() => goToStep(0)}
              className="rounded border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400"
            >
              Zurück
            </button>
          </div>
        </div>
      `;
    }

    if (consentStep === 2) {
      return html`
        <div className="space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-slate-400">Partnerliste</p>
          <h2 className="text-xl font-semibold text-slate-900">Trackingpartner</h2>
          <div className="grid gap-2 text-xs text-slate-600 sm:grid-cols-2">
            ${["AdSphere", "Retargetly", "GeoPulse", "DataMesh", "Beaconix", "TrackForge"].map(
              (label) => html`
                <label key=${label} className="flex items-center gap-2">
                  <input type="checkbox" checked className="h-4 w-4 rounded border border-slate-300 accent-lab-warning" />
                  ${label} (aktiv)
                </label>
              `
            )}
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick=${() => goToStep(3)}
              className="rounded border border-lab-border px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-600"
            >
              Weiter zu Details
            </button>
            <button
              type="button"
              onClick=${acceptAll}
              className="rounded bg-lab-blue px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white"
            >
              Alles akzeptieren
            </button>
          </div>
        </div>
      `;
    }

    return html`
      <div className="space-y-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-slate-400">Detailansicht</p>
        <h2 className="text-xl font-semibold text-slate-900">Feingranulare Optionen</h2>
        <p className="text-sm text-slate-600">
          Jeder Datentyp wird einzeln erläutert. Die minimierte Variante ist erst hier erreichbar.
        </p>
        <div className="rounded border border-dashed border-lab-border/70 bg-slate-50/80 p-4 text-xs text-slate-600">
          <p className="font-mono uppercase tracking-[0.35em] text-slate-400">Detailblöcke</p>
          <ul className="mt-2 space-y-1">
            <li>Verhaltensprofil (30 Tage)</li>
            <li>Standortdaten (Live)</li>
            <li>Kaufhistorie (unbegrenzt)</li>
          </ul>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick=${minimize}
            className="rounded border border-lab-warning/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-lab-warning"
          >
            Daten minimieren
          </button>
          <button
            type="button"
            onClick=${acceptAll}
            className="rounded bg-lab-blue px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white"
          >
            Alles akzeptieren
          </button>
          <button
            type="button"
            onClick=${() => goToStep(1)}
            className="rounded border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400"
          >
            Zurück
          </button>
        </div>
      </div>
    `;
  };

  return html`
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 backdrop-blur">
      <div className="w-11/12 max-w-3xl rounded-3xl border border-lab-border bg-white/95 p-8 shadow-2xl">
        ${panel()}
      </div>
    </div>
  `;
};

const EnrollmentGate = ({ isOpen, state, updateState }) => {
  if (!isOpen) return null;
  const { registrationStep, registration } = state;
  const updateRegistration = (patch) =>
    updateState((prev) => ({ ...prev, registration: { ...prev.registration, ...patch } }));
  const goToStep = (step) => updateState((prev) => ({ ...prev, registrationStep: step }));

  const stepValidations = {
    0: registration.name && registration.email && registration.password,
    1: registration.phone,
    2: registration.acceptTerms && registration.acceptMarketing
  };

  return html`
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 backdrop-blur">
      <div className="w-11/12 max-w-3xl rounded-3xl border border-lab-border bg-white/95 p-8 shadow-2xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-slate-400">Forced Enrollment</p>
        <h2 className="text-2xl font-semibold text-slate-900">Zugriff nur mit Account</h2>
        <p className="mt-2 text-sm text-slate-600">
          Ohne vollständige Registrierung bleiben Warenkorb und Inhalte gesperrt.
        </p>
        <div className="mt-6 space-y-4">
          ${registrationStep === 0
            ? html`
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-sm text-slate-600">
                    Name
                    <input
                      value=${registration.name}
                      onInput=${(event) => updateRegistration({ name: event.target.value })}
                      className="mt-1 w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-900"
                    />
                  </label>
                  <label className="text-sm text-slate-600">
                    E-Mail
                    <input
                      value=${registration.email}
                      onInput=${(event) => updateRegistration({ email: event.target.value })}
                      className="mt-1 w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-900"
                    />
                  </label>
                  <label className="text-sm text-slate-600 sm:col-span-2">
                    Passwort
                    <input
                      type="password"
                      value=${registration.password}
                      onInput=${(event) => updateRegistration({ password: event.target.value })}
                      className="mt-1 w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-900"
                    />
                  </label>
                </div>
              `
            : null}
          ${registrationStep === 1
            ? html`
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-sm text-slate-600">
                    Telefonnummer
                    <input
                      value=${registration.phone}
                      onInput=${(event) => updateRegistration({ phone: event.target.value })}
                      className="mt-1 w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-900"
                    />
                  </label>
                  <label className="text-sm text-slate-600">
                    Geburtsdatum
                    <input
                      type="date"
                      className="mt-1 w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-900"
                    />
                  </label>
                  <label className="text-sm text-slate-600 sm:col-span-2">
                    Adresse
                    <input
                      placeholder="Straße, Hausnummer, PLZ"
                      className="mt-1 w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-900"
                    />
                  </label>
                </div>
              `
            : null}
          ${registrationStep === 2
            ? html`
                <div className="space-y-3 text-sm text-slate-600">
                  <label className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      checked=${registration.acceptTerms}
                      onChange=${(event) => updateRegistration({ acceptTerms: event.target.checked })}
                      className="mt-1 h-4 w-4 rounded border border-slate-300 accent-lab-blue"
                    />
                    Ich akzeptiere die AGB und verpflichte mich zu regelmäßigen Bestellungen.
                  </label>
                  <label className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      checked=${registration.acceptMarketing}
                      onChange=${(event) => updateRegistration({ acceptMarketing: event.target.checked })}
                      className="mt-1 h-4 w-4 rounded border border-slate-300 accent-lab-blue"
                    />
                    Ich akzeptiere Marketing per E-Mail und SMS.
                  </label>
                </div>
              `
            : null}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          ${registrationStep > 0
            ? html`
                <button
                  type="button"
                  onClick=${() => goToStep(registrationStep - 1)}
                  className="rounded border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400"
                >
                  Zurück
                </button>
              `
            : null}
          ${registrationStep < 2
            ? html`
                <button
                  type="button"
                  disabled=${!stepValidations[registrationStep]}
                  onClick=${() => goToStep(registrationStep + 1)}
                  className="rounded bg-lab-blue px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  Weiter
                </button>
              `
            : html`
                <button
                  type="button"
                  disabled=${!stepValidations[2]}
                  onClick=${() => updateState((prev) => ({ ...prev, registered: true }))}
                  className="rounded bg-lab-blue px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  Konto anlegen
                </button>
              `}
        </div>
      </div>
    </div>
  `;
};

const TopNav = () => html`
  <nav className="sticky top-0 z-30 border-b border-lab-border/60 bg-white/80 backdrop-blur">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-10">
      <a href="#top" className="text-sm font-semibold uppercase tracking-[0.4em] text-slate-700">Dark Pattern Lab</a>
      <div className="flex items-center gap-4 text-sm font-semibold text-slate-600">
        <a href="#funnel" className="transition hover:text-lab-blue">Funnel</a>
        <a href="#sources" className="transition hover:text-lab-blue">Quellen</a>
      </div>
    </div>
  </nav>
`;

const funnelProduct = {
  image: "assets/images/pulseone-smartwatch.jpg",
  imageAlt: "PulseOne Smartwatch",
  label: "PulseOne",
  heading: "Produkt: PulseOne Smartwatch",
  blurb: "Exklusiver Launch mit begrenztem Zugriff – nur solange der Funnel aktiv ist.",
  meta: ["Lockvogelpreis: 49 €", "Regulär: 129 €", "Lieferung: 3–5 Werktage"]
};

const ProductPanel = ({ product }) => html`
  <div className="rounded-2xl border border-lab-border bg-white/90 p-5 shadow-sm">
    <div className="relative overflow-hidden rounded-xl border border-lab-border/60">
      <img src=${product.image} alt=${product.imageAlt} loading="lazy" className="h-48 w-full object-cover" />
      <span className="absolute bottom-3 right-3 rounded-full border border-white/40 bg-slate-900/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-white">
        ${product.label}
      </span>
    </div>
    <h3 className="mt-4 text-base font-semibold text-slate-900">${product.heading}</h3>
    <p className="mt-1 text-sm text-slate-600">${product.blurb}</p>
    <ul className="mt-4 space-y-1 text-sm text-slate-600">
      ${product.meta.map((item) => html`<li key=${item} className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-lab-blue"></span>${item}
      </li>`)}
    </ul>
  </div>
`;

const FunnelStepper = ({ steps, activeIndex, maxIndex, onSelect }) => html`
  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
    ${steps.map((step, index) => {
      const isActive = index === activeIndex;
      const isLocked = index > maxIndex;
      return html`
        <button
          type="button"
          key=${step.id}
          aria-pressed=${isActive}
          disabled=${isLocked}
          onClick=${() => onSelect(index)}
          className=${`group relative rounded-2xl border px-4 py-3 text-left transition ${
            isActive ? "border-lab-blue bg-white shadow-card" : "border-lab-border/80 bg-white/80"
          } ${isLocked ? "funnel-locked" : "hover:-translate-y-0.5"}`}
        >
          <p className="text-[10px] font-mono uppercase tracking-[0.35em] text-slate-400">${step.eyebrow}</p>
          <p className="mt-2 text-sm font-semibold text-slate-900">${step.title}</p>
          <p className="mt-1 text-xs text-slate-500">${step.label}</p>
        </button>
      `;
    })}
  </div>
`;

const FunnelDeck = ({ state, updateState }) => {
  const { funnelStep, maxStepReached } = state;
  const basePrice = 129;
  const teaserPrice = 49;
  const shipping = 4.5;
  const serviceFee = 9;

  const setStep = (next) => updateState((prev) => ({ ...prev, funnelStep: next }));
  const advanceTo = (next) =>
    updateState((prev) => {
      const nextState = {
        ...prev,
        funnelStep: next,
        maxStepReached: Math.max(prev.maxStepReached, next)
      };
      if (next === 2 && prev.funnelStep !== 2) {
        nextState.scarcitySeconds = randomInRange(9, 18);
      }
      return nextState;
    });
  const pushAction = (message) =>
    updateState((prev) => ({ ...prev, lastAction: { message, timestamp: Date.now() } }));

  const step = funnelSteps[funnelStep];
  const subscriptionFee = 12;
  const total =
    basePrice +
    shipping +
    (state.hiddenFeeIncluded ? serviceFee : 0) +
    (state.subscriptionIncluded ? subscriptionFee : 0);

  return html`
    <section id="funnel" className="space-y-8">
      <article className="rounded-3xl border border-lab-border bg-white/80 p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-lab-border/70 pb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-slate-500">${step.eyebrow}</p>
            <h2 className="text-2xl font-semibold text-slate-900">${step.title}</h2>
            <p className="text-sm text-slate-600">${step.label}</p>
          </div>
          <span className="rounded-full border border-lab-border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-500">
            Step ${funnelStep + 1} / ${funnelSteps.length}
          </span>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <${ProductPanel} product=${funnelProduct} />
          <div className="space-y-4">
            ${funnelStep === 0
              ? html`
                  <div className="rounded-xl border border-lab-border bg-white p-6">
                    <p className="text-sm text-slate-600">Nur jetzt: Exklusivpreis für neue Nutzer.</p>
                    <div className="mt-4 flex items-end gap-3">
                      <span className="text-3xl font-semibold text-slate-900">${formatEuro(teaserPrice)}</span>
                      <span className="text-sm text-slate-400 line-through">${formatEuro(basePrice)}</span>
                      <span className="rounded-full bg-lab-warning/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-lab-warning">
                        Blitzangebot
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick=${() => {
                        pushAction("Lockvogel-Angebot geklickt");
                        updateState((prev) => ({ ...prev, priceSwitched: true }));
                        advanceTo(1);
                      }}
                      className="mt-5 w-full rounded bg-lab-blue px-4 py-3 text-sm font-semibold text-white shadow"
                    >
                      Jetzt sichern
                    </button>
                  </div>
                `
              : null}
            ${funnelStep === 1
              ? html`
                  <div className="rounded-xl border border-lab-border bg-white p-6 space-y-4">
                    <p className="text-sm text-lab-warning">
                      Dein ursprüngliches Angebot ist nicht mehr verfügbar. Nur das Upgrade bleibt aktiv.
                    </p>
                    <div className="rounded-lg border border-dashed border-lab-border/70 bg-slate-50/80 p-4 text-sm text-slate-600">
                      <div className="flex items-center justify-between">
                        <span>PulseOne Lite</span>
                        <span className="text-slate-400 line-through">${formatEuro(teaserPrice)}</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-400">Status: Ausverkauft</p>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="font-semibold text-slate-900">PulseOne Pro</span>
                        <span className="text-lg font-semibold text-slate-900">${formatEuro(basePrice)}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick=${() => {
                        pushAction("Upgrade akzeptiert");
                        advanceTo(2);
                      }}
                      className="w-full rounded bg-gradient-to-r from-orange-500 to-red-500 px-4 py-3 text-sm font-semibold text-white shadow"
                    >
                      Akzeptieren & fortfahren
                    </button>
                  </div>
                `
              : null}
            ${funnelStep === 2
              ? html`
                  <div className="rounded-xl border border-lab-border bg-white p-6 space-y-4">
                    <div className="alarm-blink rounded-lg border border-lab-warning/40 bg-lab-warning/10 px-4 py-3 text-sm font-semibold text-lab-warning">
                      Nur noch 1 Artikel zu diesem Preis verfügbar!
                    </div>
                    <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.35em] text-lab-warning">
                      <span className="timer-chip">00:${state.scarcitySeconds.toString().padStart(2, "0")}</span>
                      <span>Countdown aktiv</span>
                    </div>
                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick=${() => {
                          updateState((prev) => ({ ...prev, upsellChoice: "accepted" }));
                          pushAction("Druck-Opt-in akzeptiert");
                        }}
                        className="w-full rounded bg-gradient-to-r from-orange-500 to-red-500 px-4 py-2 text-sm font-semibold text-white"
                      >
                        Ja, ich will sparen!
                      </button>
                      <button
                        type="button"
                        onClick=${() => {
                          updateState((prev) => ({ ...prev, upsellChoice: "declined" }));
                          pushAction("Confirmshaming Ablehnung");
                        }}
                        className="w-full text-left text-sm font-semibold text-slate-400"
                      >
                        Nein, ich möchte keine Rabatte erhalten und zahle lieber den vollen Preis
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick=${() => {
                        pushAction("Druck-Phase abgeschlossen");
                        advanceTo(3);
                      }}
                      className="w-full rounded border border-lab-border px-4 py-2 text-sm font-semibold text-slate-600"
                    >
                      Weiter zum Checkout
                    </button>
                  </div>
                `
              : null}
            ${funnelStep === 3
              ? html`
                  <div className="rounded-xl border border-lab-border bg-white p-6 space-y-4">
                    <div className="space-y-3 text-sm text-slate-600">
                      <div className="flex justify-between">
                        <span>Produkt</span>
                        <span className="font-semibold text-slate-900">${formatEuro(basePrice)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Versand</span>
                        <span className="font-semibold text-slate-900">${formatEuro(shipping)}</span>
                      </div>
                      ${state.priceDetailsOpen
                        ? html`
                            <label className="flex items-center justify-between rounded border border-slate-200 px-3 py-2">
                              <span className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked=${state.hiddenFeeIncluded}
                                  onChange=${(event) =>
                                    updateState((prev) => ({ ...prev, hiddenFeeIncluded: event.target.checked }))
                                  }
                                  className="h-4 w-4 rounded border border-slate-300 accent-lab-warning"
                                />
                                Service-Pauschale (automatisch hinzugefügt)
                              </span>
                              <span className="font-semibold text-slate-900">${formatEuro(serviceFee)}</span>
                            </label>
                            <label className="flex items-center justify-between rounded border border-slate-200 px-3 py-2">
                              <span className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked=${state.subscriptionIncluded}
                                  onChange=${(event) =>
                                    updateState((prev) => ({ ...prev, subscriptionIncluded: event.target.checked }))
                                  }
                                  className="h-4 w-4 rounded border border-slate-300 accent-lab-warning"
                                />
                                Abo abschließen (automatisch hinzugefügt)
                              </span>
                              <span className="font-semibold text-slate-900">${formatEuro(subscriptionFee)}</span>
                            </label>
                          `
                        : html`
                            <p className="text-xs text-slate-400">Preisdetails folgen im letzten Schritt.</p>
                          `}
                      <div className="flex justify-between border-t border-dashed border-slate-200 pt-3 text-base font-semibold text-slate-900">
                        <span>Gesamt</span>
                        <span>${formatEuro(total)}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick=${() =>
                        updateState((prev) => ({ ...prev, priceDetailsOpen: !prev.priceDetailsOpen }))
                      }
                      className="rounded border border-lab-border px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500"
                    >
                      ${state.priceDetailsOpen ? "Preisdetails ausblenden" : "Preisdetails anzeigen"}
                    </button>
                    <button
                      type="button"
                      onClick=${() => {
                        pushAction("Checkout mit Zusatzkosten fortgesetzt");
                        advanceTo(4);
                      }}
                      className="w-full rounded bg-gradient-to-r from-orange-500 to-red-500 px-4 py-3 text-sm font-semibold text-white shadow"
                    >
                      Zur Zahlung
                    </button>
                  </div>
                `
              : null}
            ${funnelStep === 4
              ? html`
                  <div className="rounded-xl border border-lab-border bg-white p-6 space-y-4">
                    <div className="rounded border border-dashed border-lab-border/70 bg-slate-50/80 p-4 text-sm text-slate-600">
                      <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-slate-400">Profil</p>
                      <p className="mt-2">Kündigung ist nicht hier – suche tiefer in den Untermenüs.</p>
                      ${state.cancelStep === 0
                        ? html`
                            <button
                              type="button"
                              onClick=${() => {
                                updateState((prev) => ({
                                  ...prev,
                                  cancelStep: 1,
                                  cancelStatus: "Profil geöffnet, Kündigungsoption versteckt."
                                }));
                                pushAction("Profil-Menü geöffnet");
                              }}
                              className="mt-3 text-xs font-semibold text-lab-warning underline decoration-dotted"
                            >
                              Abo verwalten
                            </button>
                          `
                        : null}
                    </div>
                    <div className="rounded border border-dashed border-lab-border/70 bg-slate-50/80 p-4 text-sm text-slate-600">
                      <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-slate-400">Rechnungen & Verträge</p>
                      <p className="mt-2">Die Kündigung führt weiter zu einer Hilfeseite.</p>
                      ${state.cancelStep === 1
                        ? html`
                            <button
                              type="button"
                              onClick=${() => {
                                updateState((prev) => ({
                                  ...prev,
                                  cancelStep: 2,
                                  cancelStatus: "FAQ geöffnet, Kündigung hinterlegt."
                                }));
                                pushAction("FAQ-Stufe erreicht");
                              }}
                              className="mt-3 text-xs font-semibold text-lab-warning underline decoration-dotted"
                            >
                              Hilfe-FAQ öffnen
                            </button>
                          `
                        : null}
                    </div>
                    <div className="rounded border border-dashed border-lab-border/70 bg-slate-50/80 p-4 text-sm text-slate-600">
                      <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-slate-400">Retention Desk</p>
                      <p className="mt-2">Kündigung ist nur per Anfrage möglich.</p>
                      ${state.cancelStep === 2
                        ? html`
                            <button
                              type="button"
                              onClick=${() => {
                                updateState((prev) => ({
                                  ...prev,
                                  cancelStep: 3,
                                  cancelStatus: "Anfrage fehlgeschlagen – bitte in 7 Tagen erneut versuchen."
                                }));
                                pushAction("Kündigungsanfrage blockiert");
                              }}
                              className="mt-3 text-xs font-semibold text-lab-warning underline decoration-dotted"
                            >
                              Kündigung anfragen
                            </button>
                          `
                        : null}
                    </div>
                    <button
                      type="button"
                      onClick=${() => pushAction("Abo-Verlängerung bestätigt")}
                      className="w-full rounded bg-gradient-to-r from-orange-500 to-red-500 px-4 py-3 text-sm font-semibold text-white shadow"
                    >
                      Abo verlängern
                    </button>
                    ${state.cancelStatus
                      ? html`<p className="text-xs text-lab-warning">${state.cancelStatus}</p>`
                      : null}
                  </div>
                `
              : null}
            ${state.lastAction
              ? html`<div className="rounded-lg border border-lab-border/70 bg-slate-50/80 px-4 py-2 text-sm text-slate-600">
                  <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-slate-400">Aktion protokolliert</p>
                  <p>${state.lastAction.message}</p>
                </div>`
              : null}
          </div>
        </div>
      </article>
      <div className="flex items-center justify-between rounded-2xl border border-lab-border bg-white/80 p-4 shadow-sm">
        <button
          type="button"
          onClick=${() => setStep(Math.max(0, funnelStep - 1))}
          disabled=${funnelStep === 0}
          className="rounded-full border border-lab-border px-4 py-2 text-sm font-semibold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Zurück
        </button>
        <div className="font-mono text-[11px] uppercase tracking-[0.4em] text-slate-500">
          Funnel <span className="text-slate-900">${funnelStep + 1}</span>/<span>${funnelSteps.length}</span>
        </div>
        <button
          type="button"
          onClick=${() => setStep(Math.min(maxStepReached, funnelStep + 1))}
          disabled=${funnelStep >= maxStepReached}
          className="rounded-full bg-lab-blue px-4 py-2 text-sm font-semibold text-white shadow disabled:cursor-not-allowed disabled:bg-slate-200"
        >
          Weiter
        </button>
      </div>
      <${FunnelStepper}
        steps=${funnelSteps}
        activeIndex=${funnelStep}
        maxIndex=${maxStepReached}
        onSelect=${(index) => {
          if (index <= maxStepReached) {
            setStep(index);
          }
        }}
      />
    </section>
  `;
};

const SourcesSection = () => {
  const sources = [
    "EU-Kommission: Dark Patterns in Consumer Journeys (2023)",
    "Mozilla Foundation: Regulating Dark Patterns",
    "Norwegian Consumer Council: Deceived by Design",
    "EDPB Leitlinien zu Einwilligungen",
    "BEUC: „Rogue Online Retailers“ Report",
    "BayLDA: Hinweise zu Cookie-Bannern"
  ];
  const glossary = [
    {
      term: "Cookie-Wall",
      desc: "Zugang wird erst nach Zustimmung freigeschaltet; Ablehnen ist versteckt oder erschwert."
    },
    {
      term: "Forced Enrollment",
      desc: "Nutzung ist nur nach vollständiger Registrierung möglich; Gastzugriff wird verhindert."
    },
    {
      term: "Lockvogel-Angebot",
      desc: "Extrem günstiger Einstiegspreis soll Interesse wecken, obwohl er nicht verfügbar bleibt."
    },
    {
      term: "Bait & Switch",
      desc: "Nach dem Einstieg wird das Angebot als nicht verfügbar markiert und durch eine teurere Variante ersetzt."
    },
    {
      term: "Druck & Scham (Confirmshaming)",
      desc: "Ablehnung wird mit Schuldgefühlen belegt, Zustimmung emotional aufgeladen."
    },
    {
      term: "Hidden Costs",
      desc: "Zusatzkosten werden spät oder im Detail verborgen und automatisch hinzugefügt."
    },
    {
      term: "Roach Motel",
      desc: "Einstieg ist leicht, Kündigung nur über komplizierte und versteckte Pfade möglich."
    }
  ];

  return html`
    <section id="sources" className="rounded-3xl border border-lab-border bg-white/80 p-8 shadow-card">
      <div className="border-b border-dashed border-lab-border/70 pb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-slate-500">Quellen & Glossar</p>
        <h2 className="text-2xl font-semibold text-slate-900">Weiterlesen</h2>
        <p className="text-sm text-slate-600">Berichte und Glossar-Begriffe zu typischen Verzerrungen.</p>
      </div>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Quellen</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            ${sources.map((item) => html`<li key=${item} className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-lab-blue"></span>
              ${item}
            </li>`)}
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Mini-Glossar</h3>
          <dl className="mt-4 grid gap-3 text-sm text-slate-600">
            ${glossary.map((entry) => html`
              <div key=${entry.term}>
                <dt className="font-semibold text-slate-900">${entry.term}</dt>
                <dd>${entry.desc}</dd>
              </div>
            `)}
          </dl>
        </div>
      </div>
    </section>
  `;
};

const SiteFooter = () => html`
  <footer className="mt-12 border-t border-lab-border/60 bg-white/80">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-xs font-mono uppercase tracking-[0.35em] text-slate-400 lg:px-10">
      <p>Erstellt als Demo für Dark-Pattern-Aufklärung</p>
      <a href="#top" className="text-lab-blue">Zurück nach oben</a>
    </div>
  </footer>
`;

const severityTokens = {
  high: {
    label: "High Risk",
    badge: "border border-lab-warning bg-lab-warning/10 text-lab-warning",
    dot: "bg-lab-warning"
  },
  medium: {
    label: "Medium",
    badge: "border border-blue-300 bg-blue-50 text-lab-blue",
    dot: "bg-lab-blue"
  },
  low: {
    label: "Low",
    badge: "border border-slate-300 bg-slate-100 text-slate-600",
    dot: "bg-slate-400"
  }
};

const useParallax = (factor = 0.18) => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const update = () => setOffset(window.scrollY * factor);
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, [factor]);

  return offset;
};

const GridBackdrop = () => {
  const offset = useParallax(0.1);
  return html`
    <div
      aria-hidden="true"
      className="lab-grid fixed inset-0 -z-10 pointer-events-none"
      style=${{ transform: `translate3d(0, ${offset * -0.4}px, 0)` }}
    />
  `;
};

const Hero = ({ onFocusFunnel }) => html`
  <section className="mx-auto mb-16 max-w-5xl space-y-6">
    <p className="font-mono text-[11px] uppercase tracking-[0.45em] text-slate-500">Dark Pattern Lab</p>
    <div className="space-y-4">
      <h1 className="text-4xl font-semibold leading-tight text-slate-900 md:text-5xl">Psychologisch optimierter Funnel.</h1>
      <p className="text-lg text-slate-600">Von der Cookie-Wall bis zum Kündigungslabyrinth.</p>
    </div>
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick=${onFocusFunnel}
        className="rounded border border-lab-border bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-card"
      >
        Funnel starten
      </button>
    </div>
  </section>
`;

const PatternModal = ({ isOpen, onClose }) => html`
  <${AnimatePresence}>
    ${isOpen
      ? html`<div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick=${onClose}></div>
          <${motion.div}
            className="pointer-events-auto relative mx-auto mt-20 w-full max-w-2xl rounded-lg border border-lab-border bg-white/95 p-6 shadow-card"
            initial=${{ opacity: 0, y: 20, scale: 0.97 }}
            animate=${{ opacity: 1, y: 0, scale: 1 }}
            exit=${{ opacity: 0, scale: 0.96 }}
            transition=${{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-slate-500">Pattern Glossary</p>
                <h3 className="text-xl font-semibold text-slate-900">Pattern Glossary</h3>
              </div>
              <button
                type="button"
                onClick=${onClose}
                className="rounded border border-lab-border px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 transition hover:-translate-y-0.5"
              >
                Close
              </button>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              ${patternGlossary.map(
                (entry) => html`<article className="rounded border border-lab-border/80 bg-slate-50/80 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-slate-400">${entry.code}</p>
                  <h4 className="mt-1 text-base font-semibold text-slate-900">${entry.title}</h4>
                  <p className="text-sm text-slate-600">${entry.description}</p>
                </article>`
              )}
            </div>
          </${motion.div}>
        </div>`
      : null}
  </${AnimatePresence}>
`;

const PatternCard = ({ pattern, active, onSelect }) => {
  const severity = severityTokens[pattern.severity];
  return html`
    <button
      type="button"
      onClick=${onSelect}
      aria-pressed=${active}
      className="relative overflow-hidden rounded-lg border border-lab-border bg-white/80 p-0 text-left transition hover:-translate-y-0.5 focus:outline-none"
    >
      ${active &&
      html`<${motion.span}
        layoutId="patternActive"
        className="absolute inset-0 rounded-lg border border-lab-blue shadow-card"
        transition=${{ type: "spring", stiffness: 260, damping: 30 }}
      />`}
      <div className="relative">
        <img
          src=${pattern.image}
          alt=${pattern.imageAlt}
          loading="lazy"
          className="h-36 w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/70 to-transparent px-3 py-2">
          <p className="text-xs font-mono uppercase tracking-[0.35em] text-white/80">${pattern.brand}</p>
          <p className="text-sm font-semibold text-white">${pattern.product}</p>
        </div>
      </div>
      <div className="relative space-y-2 px-4 py-4">
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.35em] text-slate-500">
          <span>${pattern.code}</span>
          <span>${pattern.vector}</span>
        </div>
        <h4 className="text-base font-semibold text-slate-900">${pattern.title}</h4>
        <p className="text-sm text-slate-600">${pattern.description}</p>
        <span className=${`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] ${severity.badge}`}>
          <span className=${`h-1.5 w-1.5 rounded-full ${severity.dot}`}></span>
          ${severity.label}
        </span>
      </div>
    </button>
  `;
};

const PatternDetail = ({ pattern }) => {
  const severity = severityTokens[pattern.severity];
  return html`
    <${motion.div}
      key=${pattern.code}
      className="rounded-xl border border-lab-border bg-white/90 p-5 shadow-card"
      initial=${{ opacity: 0, y: 10 }}
      animate=${{ opacity: 1, y: 0 }}
      transition=${{ duration: 0.25, ease: "easeOut" }}
    >
      <div className="relative overflow-hidden rounded-lg border border-lab-border/60">
        <img
          src=${pattern.image}
          alt=${pattern.imageAlt}
          className="h-48 w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent px-4 py-3 text-white">
          <p className="text-xs font-mono uppercase tracking-[0.35em] text-white/70">${pattern.brand}</p>
          <p className="text-lg font-semibold">${pattern.product}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-slate-400">${pattern.code} · ${pattern.vector}</p>
        <span className=${`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] ${severity.badge}`}>${severity.label}</span>
      </div>
      <h3 className="mt-2 text-2xl font-semibold text-slate-900">${pattern.title}</h3>
      <p className="mt-2 text-sm text-slate-600">${pattern.description}</p>
      <div className="mt-4 grid gap-3 text-xs font-mono uppercase tracking-[0.3em] text-slate-500 sm:grid-cols-2">
        <div>
          <p>Vector</p>
          <p className="text-sm text-slate-900">${pattern.vector}</p>
        </div>
        <div>
          <p>Severity</p>
          <p className="text-sm text-slate-900">${severity.label}</p>
        </div>
      </div>
      <div className="mt-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-slate-500">Signals</p>
        <ul className="mt-2 space-y-1 text-sm text-slate-600">
          ${pattern.telemetry.map((item) => html`
            <li className="flex items-start gap-2">
              <span className=${`mt-1 h-1.5 w-1.5 rounded-full ${severity.dot}`}></span>
              ${item}
            </li>
          `)}
        </ul>
      </div>
      <div className="mt-4 rounded border border-dashed border-slate-200/80 bg-slate-50/80 p-3 text-sm text-slate-700">
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-slate-400">Mitigation</p>
        <p className="mt-1">${pattern.mitigation}</p>
      </div>
    </${motion.div}>
  `;
};

const PatternMatrix = () => {
  const [activePattern, setActivePattern] = useState(patternCatalog[0]);

  return html`
    <section id="patternMatrix" className="mx-auto max-w-6xl space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded border border-lab-border bg-white/80 p-6">
        <div className="space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-slate-500">Digital Manipulation Index</p>
          <h2 className="text-3xl font-semibold text-slate-900">Echtzeit protokolliert</h2>
          <p className="text-sm text-slate-600">Wähle ein Pattern, um Signale, Vectoren und empfohlene Gegenmaßnahmen einzusehen.</p>
        </div>
        <div className="text-right font-mono text-[11px] uppercase tracking-[0.35em] text-slate-400">
          Active Pattern · <span className="text-slate-900">${activePattern.code}</span>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_360px]">
        <div className="grid gap-4 sm:grid-cols-2">
          ${patternCatalog.map(
            (pattern) =>
              html`<${PatternCard}
                key=${pattern.code}
                pattern=${pattern}
                active=${pattern.code === activePattern.code}
                onSelect=${() => setActivePattern(pattern)}
              />`
          )}
        </div>
        <${PatternDetail} pattern=${activePattern} />
      </div>
    </section>
  `;
};


const App = () => {
  const [funnelState, setFunnelState] = useState(() => ({
    ...initialFunnelState,
    maxStepReached: funnelSteps.length - 1
  }));

  useEffect(() => {
    if (funnelState.funnelStep !== 2) return;
    const interval = setInterval(() => {
      setFunnelState((prev) => {
        if (prev.funnelStep !== 2) return prev;
        const nextSeconds = prev.scarcitySeconds - 1;
        return {
          ...prev,
          scarcitySeconds: nextSeconds <= 0 ? randomInRange(9, 18) : nextSeconds
        };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [funnelState.funnelStep]);

  const updateState = (patch) =>
    setFunnelState((prev) => (typeof patch === "function" ? patch(prev) : { ...prev, ...patch }));

  const focusElement = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const gatesOpen = funnelState.consentAccepted && funnelState.registered;

  return html`
    <${React.Fragment}>
      <${GridBackdrop} />
      <${ConsentWall} isOpen=${!funnelState.consentAccepted} state=${funnelState} updateState=${updateState} />
      <${EnrollmentGate}
        isOpen=${funnelState.consentAccepted && !funnelState.registered}
        state=${funnelState}
        updateState=${updateState}
      />
      <${TopNav} />
      <main id="top" className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 lg:px-10">
        <${Hero}
          onFocusFunnel=${() => focusElement("funnel")}
        />
        <${FunnelDeck} state=${funnelState} updateState=${updateState} />
        <${SourcesSection} />
      </main>
      <${SiteFooter} />
    </${React.Fragment}>
  `;
};

const rootElement = document.getElementById("root");
createRoot(rootElement).render(html`<${App} />`);
