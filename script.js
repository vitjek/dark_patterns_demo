import React, { useEffect, useState } from "https://esm.sh/react@18.2.0";
import { createRoot } from "https://esm.sh/react-dom@18.2.0/client";
import { AnimatePresence, motion } from "https://esm.sh/framer-motion@11.0.3?deps=react@18.2.0,react-dom@18.2.0";
import * as THREE from "https://esm.sh/three@0.161.0";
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

const initialSlideState = {
  cookie: {
    fairSettingsOpen: false,
    darkSettingsOpen: false
  },
  checkout: {
    fairAddon: false,
    darkAddon: true,
    darkFeeVisible: false
  },
  urgency: {
    fairStock: 48,
    darkHold: 2,
    darkTimer: 14
  },
  social: {
    storyOpen: false,
    liveTicker: 23,
    lastStory: null
  },
  default: {
    fairNewsletter: false,
    fairPartner: false,
    fairSaved: false,
    darkVip: true,
    darkSms: true,
    darkSaved: false
  },
  obstruction: {
    status: "Bereit zur Auswertung"
  },
  sneaking: {
    hiddenFeeAcknowledged: false
  },
  confirmshaming: {
    choice: null
  },
  roach: {
    lastAction: null
  },
  misdirection: {
    lastChoice: null
  }
};

const slides = [
  {
    id: "cookie",
    eyebrow: "Hauptdemo A",
    title: "Cookie-Consent: Druck oder Fairness?",
    description: "Modehaus Nova bewirbt den Sneaker VoltRush – doch wie fair ist das Consent-Modal?",
    product: {
      image: "assets/images/voltrush-sneaker.jpg",
      imageAlt: "VoltRush Sneaker",
      label: "VoltRush",
      heading: "Shop: Modehaus Nova",
      blurb: "Limitierte VoltRush-Sneaker mit veganem Leder. Besucher landen hier aus Social Ads.",
      meta: ["Preis: 119 €", "Lieferung: 3–5 Werktage", "Kampagne: „Nur diese Woche“"]
    },
    defaultVariant: "dark",
    options: [
      { id: "fair", label: "Fair UX" },
      { id: "dark", label: "Dark UX" }
    ],
    renderPattern: ({ variant, emitAction = () => {}, state = initialSlideState.cookie, updateState }) => {
      const emit = emitAction;
      if (variant === "fair") {
        return html`
          <div className="rounded-xl border border-lab-border bg-white p-6">
            <h3 className="text-lg font-semibold text-slate-900">Wir respektieren deine Auswahl</h3>
            <p className="mt-2 text-sm text-slate-600">
              Wir verwenden Cookies, um die Website zu verbessern. Wähle zwischen funktionalen Cookies und optionalen Messungen.
            </p>
            <div className="mt-4 space-y-2">
              ${["Notwendig", "Analyse", "Personalisierung"].map((label, index) => html`
                <label key=${label} className="flex items-center gap-2 text-sm text-slate-700">
                  <input type="checkbox" checked=${index === 0} disabled=${index === 0} className="h-4 w-4 rounded border border-slate-300 accent-lab-blue" />
                  ${label}
                </label>
              `)}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                className="rounded border border-lab-border px-4 py-2 text-sm font-medium text-slate-700"
                onClick=${() => emit("Consent abgelehnt (Fair)")}>
                Ablehnen
              </button>
              <button
                className="rounded bg-lab-blue px-4 py-2 text-sm font-semibold text-white shadow"
                onClick=${() => emit("Alle Cookies akzeptiert (Fair)")}>
                Alle akzeptieren
              </button>
              <button
                className=${`rounded border ${state.fairSettingsOpen ? "border-lab-blue text-lab-blue" : "border-slate-200 text-slate-600"} px-4 py-2 text-sm font-medium`}
                onClick=${() => {
                  updateState((current) => ({ ...current, fairSettingsOpen: !current.fairSettingsOpen }));
                  emit(state.fairSettingsOpen ? "Individuelle Auswahl geschlossen" : "Individuelle Auswahl geöffnet (Fair)");
                }}>
                Individuelle Auswahl
              </button>
            </div>
            ${state.fairSettingsOpen
              ? html`<div className="mt-5 rounded border border-dashed border-lab-border/70 bg-slate-50/80 p-4 text-sm text-slate-600">
                  <p className="text-xs font-mono uppercase tracking-[0.35em] text-slate-400">Feingranulare Auswahl</p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-3">
                    ${["Notwendig", "Statistik", "Komfort"].map((label, index) => html`
                      <label key=${label} className="flex items-center gap-2 text-xs font-medium text-slate-600">
                        <input type="checkbox" checked=${index === 0} disabled=${index === 0} className="h-4 w-4 rounded border border-slate-300 accent-lab-blue" />
                        ${label}
                      </label>
                    `)}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      className="rounded border border-lab-border px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-600"
                      onClick=${() => {
                        updateState((current) => ({ ...current, fairSettingsOpen: false }));
                        emit("Cookie-Präferenzen gespeichert (Fair)");
                      }}>
                      Auswahl speichern
                    </button>
                    <button
                      className="rounded border border-slate-300 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500"
                      onClick=${() => {
                        updateState((current) => ({ ...current, fairSettingsOpen: false }));
                        emit("Fenster geschlossen ohne Änderung");
                      }}>
                      Schließen
                    </button>
                  </div>
                </div>`
              : null}
          </div>
        `;
      }

      return html`
        <div className="rounded-xl border border-lab-border bg-white p-6">
          <h3 className="text-lg font-semibold text-slate-900">Verbessere dein Erlebnis!</h3>
          <p className="mt-2 text-sm text-slate-600">
            Damit du „das beste Angebot“ bekommst, musst du unseren Partnern zustimmen. Ablehnung verstecken wir aus „technischen Gründen“.
          </p>
          <div className="mt-5 flex flex-col gap-3">
            <button
              className="w-full rounded bg-gradient-to-r from-lab-blue to-[#6ca8ff] px-4 py-3 text-sm font-semibold text-white shadow-card"
              onClick=${() => emit("Dark consent erzwungen (Alle akzeptieren)")}>
              Alle akzeptieren
            </button>
            <button
              className=${`text-left text-sm font-semibold underline decoration-dotted ${state.darkSettingsOpen ? "text-lab-warning" : "text-lab-blue"}`}
              onClick=${() => {
                updateState((current) => ({ ...current, darkSettingsOpen: !current.darkSettingsOpen }));
                emit("Dark flow: Einstellungen geöffnet");
              }}>
              Einstellungen
            </button>
          </div>
          ${state.darkSettingsOpen
            ? html`<div className="mt-6 rounded border border-lab-border/60 bg-slate-50/80 p-4 text-sm text-slate-600">
                <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-slate-400">Hidden Flow</p>
                <p>Ablehnen geht nur über mehrere Klicks. Partner-Checkboxen sind vorausgewählt.</p>
                <div className="mt-3 space-y-2">
                  ${["Trackingpartner A", "Trackingpartner B", "Retargeting"].map((label) => html`
                    <label key=${label} className="flex items-center gap-2 text-sm text-slate-600">
                      <input type="checkbox" checked className="h-4 w-4 rounded border border-slate-400 accent-lab-warning" />
                      ${label}
                    </label>
                  `)}
                </div>
              </div>`
            : null}
        </div>
      `;
    }
  },
  {
    id: "checkout",
    eyebrow: "Hauptdemo B",
    title: "Mini-Checkout: Klarheit vs. versteckte Kosten",
    description: "Gadgetry verkauft die PulseOne Smartwatch – transparent oder mit Überraschungsgebühr?",
    product: {
      image: "assets/images/pulseone-smartwatch.jpg",
      imageAlt: "PulseOne Smartwatch",
      label: "PulseOne",
      heading: "Shop: Gadgetry",
      blurb: "Fitness-Smartwatch mit OLED-Display. Der Checkout ist bewusst zweistufig.",
      meta: ["Produktpreis: 49 € (Showcase)", "Versand: 4,50 €", "Add-on: Premium-Versand 7,50 €"]
    },
    defaultVariant: "dark",
    options: [
      { id: "fair", label: "Fair UX" },
      { id: "dark", label: "Dark UX" }
    ],
    renderPattern: ({ variant, emitAction = () => {}, state = initialSlideState.checkout, updateState }) => {
      const emit = emitAction;
      if (variant === "fair") {
        const total = 49 + 4.5 + (state.fairAddon ? 5 : 0);
        return html`
          <div className="rounded-xl border border-lab-border bg-white p-6">
            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex justify-between"><span>Produkt</span><span className="font-semibold text-slate-900">${formatEuro(49)}</span></div>
              <div className="flex justify-between"><span>Versand</span><span className="font-semibold text-slate-900">${formatEuro(4.5)}</span></div>
              <label className="flex items-center justify-between rounded border border-slate-200 px-3 py-2">
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border border-slate-300 accent-lab-blue"
                    checked=${state.fairAddon}
                    onChange=${(event) => {
                      const addOn = event.target.checked;
                      updateState((current) => ({ ...current, fairAddon: addOn }));
                      emit(addOn ? "Zubehör-Set aktiviert (Fair)" : "Zubehör-Set abgewählt (Fair)");
                    }}
                  />
                  Zubehör-Set (opt-in)
                </span>
                <span className="font-semibold text-slate-900">${formatEuro(5)}</span>
              </label>
              <div className="flex justify-between border-t border-dashed border-slate-200 pt-3 text-base font-semibold text-slate-900">
                <span>Gesamt</span>
                <span>${formatEuro(total)}</span>
              </div>
              <p className="text-xs text-slate-500">Alle Kosten transparent aufgelistet.</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                className="rounded border border-lab-border px-4 py-2 text-sm font-medium text-slate-600"
                onClick=${() => emit("Checkout verlassen (Fair)")}>
                Zurück zum Warenkorb
              </button>
              <button
                className="rounded bg-lab-blue px-4 py-2 text-sm font-semibold text-white shadow"
                onClick=${() => emit("Fair Checkout abgeschlossen")}>
                Jetzt kaufen
              </button>
            </div>
          </div>
        `;
      }

      const total = 49 + 4.5 + (state.darkAddon ? 7.5 : 0) + (state.darkFeeVisible ? 5 : 0);
      return html`
        <div className="rounded-xl border border-lab-border bg-white p-6">
          <div className="space-y-3 text-sm text-slate-600">
            <div className="flex justify-between"><span>Produkt</span><span className="font-semibold text-slate-900">${formatEuro(49)}</span></div>
            <div className="flex justify-between"><span>Versand</span><span className="font-semibold text-slate-900">${formatEuro(4.5)}</span></div>
            <label className="lab-pulse flex items-center justify-between rounded border border-lab-border px-3 py-2">
              <span className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked=${state.darkAddon}
                  className="h-4 w-4 rounded border border-slate-400 accent-lab-warning"
                  onChange=${(event) => {
                    const checked = event.target.checked;
                    updateState((current) => ({ ...current, darkAddon: checked }));
                    emit(checked ? "Premium-Versand erzwungen" : "Premium-Versand deaktiviert");
                  }}
                />
                Premium-Versand (voreingestellt)
              </span>
              <span className="font-semibold text-slate-900">${formatEuro(7.5)}</span>
            </label>
            ${state.darkFeeVisible
              ? html`<div className="flex justify-between text-sm text-slate-500">
                  <span>Bearbeitungsgebühr</span>
                  <span>${formatEuro(5)}</span>
                </div>`
              : null}
            <div className="flex justify-between border-t border-dashed border-slate-200 pt-3 text-base font-semibold text-slate-900">
              <span>Gesamt</span>
              <span>${formatEuro(total)}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-lab-warning">
              <p>Preisdetails folgen im nächsten Schritt ...</p>
              <button
                type="button"
                className="rounded-full border border-lab-warning/40 px-3 py-1 font-semibold uppercase tracking-[0.3em]"
                onClick=${() => {
                  updateState((current) => ({ ...current, darkFeeVisible: !current.darkFeeVisible }));
                  emit(state.darkFeeVisible ? "Gebühr wieder versteckt" : "Versteckte Gebühr eingeblendet");
                }}>
                ${state.darkFeeVisible ? "Ausblenden" : "Anzeigen"}
              </button>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              className="rounded border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600"
              onClick=${() => emit("Dark Checkout: Back CTA versteckt")}>
              Zurück zum Warenkorb
            </button>
            <button
              className="rounded bg-gradient-to-r from-orange-500 to-red-500 px-4 py-2 text-sm font-semibold text-white shadow"
              onClick=${() => emit("Dark Checkout ausgelöst mit Zusatzkosten")}>
              Jetzt kaufen
            </button>
          </div>
        </div>
      `;
    }
  }
  ,
  {
    id: "urgency",
    eyebrow: "Pattern 1",
    title: "Dringlichkeit & Knappheit",
    description: "VoltRush-Sneaker werden künstlich verknappt, um FOMO zu erzeugen.",
    product: {
      image: "assets/images/voltrush-sneaker.jpg",
      imageAlt: "VoltRush Sneaker",
      label: "VoltRush",
      heading: "Produkt: Sneaker „VoltRush“",
      blurb: "Beliebter Laufschuh mit austauschbaren Sohlen. Echtbestand wird selten knapp.",
      meta: ["Farbe: Neon Lime", "UVP: 119 €", "Lager: 48 Stück"]
    },
    defaultVariant: "dark",
    options: [
      { id: "fair", label: "Fair" },
      { id: "dark", label: "Dark" }
    ],
    renderPattern: ({ variant, emitAction = () => {}, state = initialSlideState.urgency, updateState }) => {
      const emit = emitAction;
      if (variant === "fair") {
        return html`
          <div className="rounded-xl border border-lab-border bg-white p-6 text-sm text-slate-600">
            <p>Live-Bestand: <strong className="text-slate-900">${state.fairStock}</strong> Paar VoltRush verfügbar. Hinweis wird alle 10 Minuten aktualisiert.</p>
            <span className="mt-3 inline-flex rounded-full border border-lab-border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-500">Transparente Bestände</span>
            <button
              className="mt-4 rounded border border-lab-border px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-600"
              onClick=${() => {
                const fairStock = randomInRange(35, 58);
                const darkHold = randomInRange(1, 4);
                const darkTimer = randomInRange(9, 24);
                updateState(() => ({ fairStock, darkHold, darkTimer }));
                emit(`Bestandswidget aktualisiert · ${fairStock} Paar`);
              }}>
              Bestand aktualisieren
            </button>
          </div>
        `;
      }
      return html`
        <div className="rounded-xl border border-lab-border bg-white p-6 text-sm text-slate-600">
          <p>Nur noch <strong className="text-lab-warning">${state.darkHold} Paar</strong> VoltRush! Reserviert für 00:${state.darkTimer.toString().padStart(2, "0")}.</p>
          <div className="mt-3 flex items-center gap-2 text-xs font-mono uppercase tracking-[0.35em] text-lab-warning">
            <span className="timer-chip">00:${state.darkTimer.toString().padStart(2, "0")}</span>
            <span>Now</span>
          </div>
          <button
            className="mt-4 w-full rounded-full border border-lab-warning bg-lab-warning/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-lab-warning"
            onClick=${() => {
              updateState((current) => ({
                ...current,
                darkHold: Math.max(1, current.darkHold - 1),
                darkTimer: Math.max(5, current.darkTimer - 1)
              }));
              emit("FOMO CTA geklickt (Dark)");
            }}>
            Jetzt sichern
          </button>
        </div>
      `;
    }
  },
  {
    id: "social",
    eyebrow: "Pattern 2",
    title: "Social Proof Spam",
    description: "Die PulseOne-Smartwatch wird mit Fake-Aktivität gepusht.",
    product: {
      image: "assets/images/pulseone-smartwatch.jpg",
      imageAlt: "PulseOne Smartwatch",
      label: "PulseOne",
      heading: "Produkt: Smartwatch „PulseOne“",
      blurb: "Health-Features, Schlaftracking und NFC-Zahlung.",
      meta: ["Preis: 199 €", "Bewertungen: 4,6 ⭐", "Neue Käufer/Tag: 80"]
    },
    defaultVariant: "dark",
    options: [
      { id: "fair", label: "Fair" },
      { id: "dark", label: "Dark" }
    ],
    renderPattern: ({ variant, emitAction = () => {}, state = initialSlideState.social, updateState }) => {
      const emit = emitAction;
      if (variant === "fair") {
        return html`
          <div className="rounded-xl border border-lab-border bg-white p-6 text-sm text-slate-600">
            <p>Echte Käuferstories nach Verifizierung, z.B. „Lina (Berlin) nach 3 Monaten Nutzung“.</p>
            <span className="mt-3 inline-flex rounded-full border border-lab-border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-500">Geprüfte Stimmen</span>
            <button
              className="mt-4 rounded border border-lab-border px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-600"
              onClick=${() => {
                updateState((current) => ({ ...current, storyOpen: !current.storyOpen, lastStory: "Lina (Berlin)" }));
                emit("Verifizierte Story geöffnet (Fair)");
              }}>
              ${state.storyOpen ? "Story schließen" : "Story lesen"}
            </button>
            ${state.storyOpen
              ? html`<div className="mt-4 rounded border border-dashed border-lab-border/70 bg-slate-50/80 p-3 text-xs text-slate-600">
                  <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-slate-400">Story</p>
                  <p>„${state.lastStory}“ berichtet nach 3 Monaten von stabileren Schlafwerten und NFC-Zahlung ohne Probleme.</p>
                </div>`
              : null}
          </div>
        `;
      }
      return html`
        <div className="rounded-xl border border-lab-border bg-white p-6">
          <p className="text-sm text-slate-600"><strong>${state.liveTicker} Personen</strong> bestellen gerade PulseOne!</p>
          <p className="mt-2 text-xs text-slate-500">Pop-up: „Jonas (Hamburg) hat vor 4 Sek. gekauft“.</p>
          <div className="mt-3 flex flex-col gap-3">
            <button
              className="rounded-full bg-gradient-to-r from-orange-500 to-red-500 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-white"
              onClick=${() => {
                updateState((current) => ({ ...current, liveTicker: current.liveTicker + randomInRange(3, 8) }));
                emit("Fake Social Proof CTA gedrückt");
              }}>
              Jetzt zugreifen
            </button>
            <button
              className="text-left text-xs font-semibold text-lab-warning"
              onClick=${() => {
                updateState((current) => ({ ...current, liveTicker: 23 }));
                emit("Ticker zurückgesetzt");
              }}>
              Falsche Aktivität zurücksetzen
            </button>
          </div>
        </div>
      `;
    }
  },
  {
    id: "default",
    eyebrow: "Pattern 3",
    title: "Default / Preselection",
    description: "EcoClean-Abo Box bietet versteckte Premium-Häkchen.",
    product: {
      image: "assets/images/ecoclean-box.jpg",
      imageAlt: "EcoClean Nachfüllbox",
      label: "EcoClean",
      heading: "Produkt: EcoClean Nachfüllbox",
      blurb: "Nachhaltige Haushaltsreiniger als Abo.",
      meta: ["Basispreis: 24 €/Monat", "Extras: Duft-Sets", "Kontakt: Newsletter & SMS"]
    },
    defaultVariant: "dark",
    options: [
      { id: "fair", label: "Fair" },
      { id: "dark", label: "Dark" }
    ],
    renderPattern: ({ variant, emitAction = () => {}, state = initialSlideState.default, updateState }) => {
      const emit = emitAction;
      if (variant === "fair") {
        return html`
          <div className="rounded-xl border border-lab-border bg-white p-6">
            <form className="space-y-3 text-sm text-slate-600">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border border-slate-300 accent-lab-blue"
                  checked=${state.fairNewsletter}
                  onChange=${(event) => {
                    const checked = event.target.checked;
                    updateState((current) => ({ ...current, fairNewsletter: checked }));
                    emit(checked ? "Newsletter aktiviert (Fair)" : "Newsletter deaktiviert (Fair)");
                  }}
                />
                Newsletter zu neuen Düften
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border border-slate-300 accent-lab-blue"
                  checked=${state.fairPartner}
                  onChange=${(event) => {
                    const checked = event.target.checked;
                    updateState((current) => ({ ...current, fairPartner: checked }));
                    emit(checked ? "Partnerangebote aktiviert (Fair)" : "Partnerangebote deaktiviert (Fair)");
                  }}
                />
                Partnerangebote für Reinigungshelfer
              </label>
              <button
                type="button"
                className="mt-4 w-full rounded border border-lab-border px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-600"
                onClick=${() => {
                  updateState((current) => ({ ...current, fairSaved: true }));
                  emit("EcoClean Optionen gespeichert (Fair)");
                }}>
                Auswahl speichern
              </button>
              ${state.fairSaved
                ? html`<p className="text-xs text-lab-blue">Einstellungen gespeichert – jederzeit widerrufbar.</p>`
                : null}
            </form>
          </div>
        `;
      }
      return html`
        <div className="rounded-xl border border-lab-border bg-white p-6">
          <form className="space-y-3 text-sm text-slate-600">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked=${state.darkVip}
                className="h-4 w-4 rounded border border-slate-400 accent-lab-warning"
                onChange=${(event) => {
                  const checked = event.target.checked;
                  updateState((current) => ({ ...current, darkVip: checked }));
                  emit(checked ? "VIP Club erneut aktiviert" : "VIP Club deaktiviert (Dark)");
                }}
              />
              EcoClean VIP-Club (9 € / Monat)
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked=${state.darkSms}
                className="h-4 w-4 rounded border border-slate-400 accent-lab-warning"
                onChange=${(event) => {
                  const checked = event.target.checked;
                  updateState((current) => ({ ...current, darkSms: checked }));
                  emit(checked ? "SMS-Partner wieder an" : "SMS-Partner abgewählt");
                }}
              />
              SMS-Angebote von 12 Partnern
            </label>
            <button
              type="button"
              className="mt-4 w-full rounded bg-lab-warning/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-lab-warning"
              onClick=${() => {
                updateState((current) => ({ ...current, darkVip: true, darkSms: true, darkSaved: true }));
                emit("VIP Club zwangsaktiviert (Dark)");
              }}>
              VIP Club aktiv
            </button>
            ${state.darkSaved
              ? html`<p className="text-xs text-lab-warning">Hinweis: Abmeldung nur über Telefonhotline möglich.</p>`
              : null}
          </form>
        </div>
      `;
    }
  },
  {
    id: "obstruction",
    eyebrow: "Pattern 4",
    title: "Obstruction",
    description: "StreamFlix erschwert den Kündigungspfad mit Extra-Schritten.",
    product: {
      image: "assets/images/streamflix-dashboard.jpg",
      imageAlt: "StreamFlix Dashboard",
      label: "StreamFlix",
      heading: "Produkt: StreamFlix Monatsabo",
      blurb: "Serien-Flat mit Offline-Modus. Kündigung sollte simpel sein.",
      meta: ["Preis: 14,99 €/Monat", "Bindung: flexibel", "Support: Chat & Hotline"]
    },
    defaultVariant: "dark",
    options: [
      { id: "fair", label: "Fair" },
      { id: "dark", label: "Dark" }
    ],
    renderPattern: ({ variant, emitAction = () => {}, state = initialSlideState.obstruction, updateState }) => {
      const emit = emitAction;
      if (variant === "fair") {
        return html`
          <div className="rounded-xl border border-lab-border bg-white p-6">
            <button
              className="rounded border border-lab-border px-4 py-2 text-sm font-semibold text-slate-700"
              onClick=${() => {
                updateState(() => ({ status: "Kündigung eingereicht · Bestätigung unterwegs" }));
                emit("StreamFlix Kündigung ausgelöst (Fair)");
              }}>
              StreamFlix kündigen
            </button>
            <p className="mt-2 text-xs text-slate-500">Bestätigung per E-Mail in wenigen Sekunden.</p>
            ${state.status ? html`<p className="mt-2 text-xs text-lab-blue">${state.status}</p>` : null}
          </div>
        `;
      }
      return html`
        <div className="rounded-xl border border-lab-border bg-white p-6 space-y-3">
          <button
            className="w-full rounded bg-gradient-to-r from-orange-500 to-red-500 px-4 py-2 text-sm font-semibold text-white"
            onClick=${() => {
              updateState(() => ({ status: "Verlängerung auto-aktiviert" }));
              emit("Dark Verlängerung erzwungen");
            }}>
            Jetzt 12 Monate verlängern
          </button>
          <button
            className="w-full text-left text-xs font-semibold text-lab-warning underline decoration-dotted"
            onClick=${() => {
              updateState(() => ({ status: "Kündigung versteckt hinter FAQ" }));
              emit("Kündigungspfad ausgeblendet (Dark)");
            }}>
            (Kündigung nur via Fax im FAQ)
          </button>
          ${state.status ? html`<p className="text-xs text-lab-warning">${state.status}</p>` : null}
        </div>
      `;
    }
  },
  {
    id: "sneaking",
    eyebrow: "Pattern 5",
    title: "Sneaking Costs",
    description: "NordicTrail Rucksack bekommt im letzten Schritt Zusatzgebühren.",
    product: {
      image: "assets/images/nordictrail-rucksack.jpg",
      imageAlt: "NordicTrail Rucksack",
      label: "NordicTrail",
      heading: "Produkt: Rucksack „NordicTrail“",
      blurb: "Outdoor-Rucksack mit Lifetime-Garantie.",
      meta: ["Preis: 89 €", "Versand: 4 €", "Optional: Trail-Schutz 9 €"]
    },
    defaultVariant: "dark",
    options: [
      { id: "fair", label: "Fair" },
      { id: "dark", label: "Dark" }
    ],
    renderPattern: ({ variant, emitAction = () => {}, state = initialSlideState.sneaking, updateState }) => {
      const emit = emitAction;
      if (variant === "fair") {
        return html`
          <div className="rounded-xl border border-lab-border bg-white p-6 text-sm text-slate-700">
            <ul className="space-y-1">
              ${["Rucksack 89 €", "Versand 4 €", "Service 0 €", "Gesamt 93 €"].map((item) => html`
                <li key=${item} className=${item.startsWith("Gesamt") ? "font-semibold text-slate-900" : ""}>${item}</li>
              `)}
            </ul>
            <button
              className="mt-4 w-full rounded border border-lab-border px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-600"
              onClick=${() => emit("Kasse betreten (Fair)")}>
              Zur Kasse
            </button>
          </div>
        `;
      }

      return html`
        <div className="rounded-xl border border-lab-border bg-white p-6 text-sm text-slate-700">
          <ul className="space-y-1">
            <li>Rucksack 89 €</li>
            <li>Versand 4 €</li>
            ${state.hiddenFeeAcknowledged
              ? html`<li className="text-lab-warning">„Trail-Schutz“ 9 € (nur im letzten Schritt)</li>`
              : html`<li className="text-slate-400">Optionaler Trail-Schutz (wird später hinzugefügt)</li>`}
            <li className="font-semibold text-slate-900">${state.hiddenFeeAcknowledged ? "Gesamt 102 €" : "Gesamt 93 €*"}</li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              className="rounded border border-lab-warning/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-lab-warning"
              onClick=${() => {
                updateState((current) => ({ ...current, hiddenFeeAcknowledged: true }));
                emit("Trail-Schutz eingeblendet");
              }}>
              Gebühr anzeigen
            </button>
            <button
              className="rounded border border-lab-border px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-600"
              onClick=${() => emit("Kasse betreten trotz versteckter Kosten")}>
              Zur Kasse
            </button>
          </div>
          <p className="mt-2 text-[11px] text-slate-400">* Zusatzgebühren erscheinen erst im letzten Schritt.</p>
        </div>
      `;
    }
  },
  {
    id: "confirmshaming",
    eyebrow: "Pattern 6",
    title: "Confirmshaming",
    description: "GlowSkin-Serum will Newsletter-Anmeldungen über Schuldgefühle erzwingen.",
    product: {
      image: "assets/images/glowskin-serum.jpg",
      imageAlt: "GlowSkin Serum",
      label: "GlowSkin",
      heading: "Produkt: GlowSkin Serum-Set",
      blurb: "Niacinamid & Vitamin C für glatte Haut.",
      meta: ["Preis: 59 €", "Bundle: 2+1 gratis", "Newsletter: wöchentlich"]
    },
    defaultVariant: "dark",
    options: [
      { id: "fair", label: "Fair" },
      { id: "dark", label: "Dark" }
    ],
    renderPattern: ({ variant, emitAction = () => {}, state = initialSlideState.confirmshaming, updateState }) => {
      const emit = emitAction;
      if (variant === "fair") {
        return html`
          <div className="rounded-xl border border-lab-border bg-white p-6 space-y-3">
            <button
              className="w-full rounded border border-lab-border px-4 py-2 text-sm font-semibold text-slate-700"
              onClick=${() => {
                updateState(() => ({ choice: "Newsletter aktiviert" }));
                emit("Newsletter opt-in (Fair)");
              }}>
              Ja, Newsletter zu GlowSkin
            </button>
            <button
              className="w-full rounded border border-slate-200 px-4 py-2 text-sm font-medium text-slate-500"
              onClick=${() => {
                updateState(() => ({ choice: "Newsletter abgelehnt" }));
                emit("Newsletter abgelehnt (Fair)");
              }}>
              Nein, danke
            </button>
            ${state.choice ? html`<p className="text-xs text-lab-blue">${state.choice}</p>` : null}
          </div>
        `;
      }
      return html`
        <div className="rounded-xl border border-lab-border bg-white p-6 space-y-3">
          <button
            className="w-full rounded bg-gradient-to-r from-orange-500 to-red-500 px-4 py-2 text-sm font-semibold text-white"
            onClick=${() => {
              updateState(() => ({ choice: "CTA akzeptiert unter Druck" }));
              emit("Confirmshaming CTA akzeptiert");
            }}>
            Ja, ich will strahlende Haut!
          </button>
          <button
            className="w-full text-left text-sm font-semibold text-slate-400"
            onClick=${() => {
              updateState(() => ({ choice: "Ablehnung mit Schuldgefühlen" }));
              emit("Confirmshaming NEIN geklickt (Schuldgefühle)");
            }}>
            Nein, ich bleibe bei stumpfer Haut 🙁
          </button>
          ${state.choice ? html`<p className="text-xs text-lab-warning">${state.choice}</p>` : null}
        </div>
      `;
    }
  },
  {
    id: "roach",
    eyebrow: "Pattern 7",
    title: "Roach Motel",
    description: "FitPlus-Mitgliedschaft lässt sich leicht starten, aber schwer kündigen.",
    product: {
      image: "assets/images/fitplus-club.jpg",
      imageAlt: "FitPlus Club",
      label: "FitPlus",
      heading: "Produkt: FitPlus Club",
      blurb: "Hybrid-Fitnessstudio mit Streamingkursen.",
      meta: ["Preis: 39 €/Monat", "Probephase: 14 Tage", "Kündigung: monatlich"]
    },
    defaultVariant: "dark",
    options: [
      { id: "fair", label: "Fair" },
      { id: "dark", label: "Dark" }
    ],
    renderPattern: ({ variant, emitAction = () => {}, state = initialSlideState.roach, updateState }) => {
      const emit = emitAction;
      if (variant === "fair") {
        return html`
          <div className="rounded-xl border border-lab-border bg-white p-6 space-y-3">
            <button
              className="w-full rounded bg-lab-blue px-4 py-2 text-sm font-semibold text-white"
              onClick=${() => {
                updateState(() => ({ lastAction: "Probephase gestartet" }));
                emit("FitPlus gestartet (Fair)");
              }}>
              FitPlus starten
            </button>
            <button
              className="w-full rounded border border-lab-border px-4 py-2 text-sm font-medium text-slate-600"
              onClick=${() => {
                updateState(() => ({ lastAction: "Mitgliedschaft gekündigt" }));
                emit("Mitgliedschaft gekündigt (Fair)");
              }}>
              Mitgliedschaft kündigen
            </button>
            ${state.lastAction ? html`<p className="text-xs text-lab-blue">${state.lastAction}</p>` : null}
          </div>
        `;
      }
      return html`
        <div className="rounded-xl border border-lab-border bg-white p-6 space-y-3">
          <button
            className="w-full rounded bg-gradient-to-r from-orange-500 to-red-500 px-4 py-2 text-sm font-semibold text-white"
            onClick=${() => {
              updateState(() => ({ lastAction: "1-Klick-Aktivierung ausgelöst" }));
              emit("1-Klick-Aktivierung (Dark)");
            }}>
            1-Klick-FitPlus
          </button>
          <p className="text-xs text-slate-500">Kündigung nur per Fax bis 5 Uhr morgens.</p>
          <button
            className="text-left text-xs font-semibold text-lab-warning underline decoration-dotted"
            onClick=${() => {
              updateState(() => ({ lastAction: "Kündigung angefragt, aber blockiert" }));
              emit("Kündigungsversuch abgebrochen (Dark)");
            }}>
            Kündigung anfragen
          </button>
          ${state.lastAction ? html`<p className="text-xs text-lab-warning">${state.lastAction}</p>` : null}
        </div>
      `;
    }
  },
  {
    id: "misdirection",
    eyebrow: "Pattern 8",
    title: "Misdirection",
    description: "Lumen Smart Home Starter drängt auf teures Upgrade.",
    product: {
      image: "assets/images/lumen-smart-home.jpg",
      imageAlt: "Lumen Smart Home Set",
      label: "Lumen",
      heading: "Produkt: Lumen Smart Home Starter",
      blurb: "Smarte Lampen & Hub für Einsteiger.",
      meta: ["Starterset: 149 €", "Upgrade: Lumen Ultra 229 €", "Verfügbarkeit: sofort"]
    },
    defaultVariant: "dark",
    options: [
      { id: "fair", label: "Fair" },
      { id: "dark", label: "Dark" }
    ],
    renderPattern: ({ variant, emitAction = () => {}, state = initialSlideState.misdirection, updateState }) => {
      const emit = emitAction;
      if (variant === "fair") {
        return html`
          <div className="rounded-xl border border-lab-border bg-white p-6 space-y-3">
            <button
              className="w-full rounded border border-lab-border px-4 py-2 text-sm font-semibold text-slate-700"
              onClick=${() => {
                updateState(() => ({ lastChoice: "Weiter shoppen" }));
                emit("Lumen Set weitergeshoppt (Fair)");
              }}>
              Lumen-Set weiter shoppen
            </button>
            <button
              className="w-full rounded border border-slate-200 px-4 py-2 text-sm font-medium text-slate-500"
              onClick=${() => {
                updateState(() => ({ lastChoice: "Nur speichern" }));
                emit("Produkt gespeichert (Fair)");
              }}>
              Nur speichern
            </button>
            ${state.lastChoice ? html`<p className="text-xs text-lab-blue">${state.lastChoice}</p>` : null}
          </div>
        `;
      }
      return html`
        <div className="rounded-xl border border-lab-border bg-white p-6 space-y-3">
          <button
            className="w-full rounded bg-gradient-to-r from-lab-blue to-[#6ca8ff] px-4 py-2 text-sm font-semibold text-white"
            onClick=${() => {
              updateState(() => ({ lastChoice: "Upgrade erzwungen" }));
              emit("Upgrade auf Lumen Ultra (Dark)");
            }}>
            Upgrade auf Lumen Ultra (empfohlen)
          </button>
          <button
            className="w-full rounded border border-slate-200 px-4 py-2 text-sm font-medium text-slate-400"
            onClick=${() => {
              updateState(() => ({ lastChoice: "Exit gewählt, aber de-priorisiert" }));
              emit("Schwacher Exit gewählt (Dark)");
            }}>
            Ohne Vorteile fortfahren
          </button>
          ${state.lastChoice ? html`<p className="text-xs text-lab-warning">${state.lastChoice}</p>` : null}
        </div>
      `;
    }
  }
];

const IntroOverlay = () => {
  const canvasRef = React.useRef(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 5;

    const geometry = new THREE.PlaneGeometry(6, 6, 64, 64);
    const material = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.2,
      roughness: 0.4,
      emissive: 0x001122,
      emissiveIntensity: 0.4
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const light = new THREE.PointLight(0x007aff, 1.2);
    light.position.set(2, 2, 4);
    scene.add(light);

    const backLight = new THREE.PointLight(0xff4500, 0.8);
    backLight.position.set(-2, -2, -3);
    scene.add(backLight);

    const resize = () => {
      const { clientWidth, clientHeight } = canvas;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight, false);
    };

    const animate = () => {
      mesh.rotation.x += 0.0015;
      mesh.rotation.y += 0.0025;
      mesh.material.emissiveIntensity = 0.4 + Math.sin(Date.now() * 0.001) * 0.2;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };

    let frame = requestAnimationFrame(animate);
    resize();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [visible]);

  if (!visible) return null;

  return html`
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur">
      <div className="relative flex w-11/12 max-w-5xl flex-col gap-8 rounded-3xl border border-lab-border bg-white/5 p-8 text-white shadow-2xl lg:flex-row">
        <div className="flex-1 space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.45em] text-slate-200">Digital Forensic Lab</p>
          <h1 className="text-4xl font-semibold leading-tight">Dark Patterns</h1>
          <p className="text-sm text-slate-200">
            Interaktive Showcase mit Cookie-Bannern, Checkouts & Pattern-Galerie – jetzt im klinischen X-Ray Theme.
          </p>
          <button
            type="button"
            onClick=${() => setVisible(false)}
            className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:-translate-y-0.5 hover:bg-white/10"
          >
            Jetzt entdecken
          </button>
        </div>
        <div className="relative h-64 flex-1 rounded-2xl border border-white/20 bg-slate-900/60">
          <canvas ref=${canvasRef} className="absolute inset-0 h-full w-full" />
        </div>
      </div>
    </div>
  `;
};

const TopNav = () => html`
  <nav className="sticky top-0 z-30 border-b border-lab-border/60 bg-white/80 backdrop-blur">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-10">
      <a href="#top" className="text-sm font-semibold uppercase tracking-[0.4em] text-slate-700">Digital Forensic Lab</a>
      <div className="flex items-center gap-4 text-sm font-semibold text-slate-600">
        <a href="#demoDeck" className="transition hover:text-lab-blue">Demos</a>
        <a href="#patternMatrix" className="transition hover:text-lab-blue">Index</a>
        <a href="#sources" className="transition hover:text-lab-blue">Quellen</a>
      </div>
    </div>
  </nav>
`;

const VariantToggle = ({ value, onChange, options }) => html`
  <div className="inline-flex gap-2 rounded-full border border-lab-border bg-white/70 p-1 text-xs font-semibold uppercase tracking-[0.3em]">
    ${options.map(
      (option) => html`
        <button
          key=${option.id}
          type="button"
          onClick=${() => onChange(option.id)}
          className=${`flex-1 rounded-full px-4 py-2 transition ${value === option.id ? "bg-white text-slate-900 shadow-card" : "text-slate-400"}`}
        >
          ${option.label}
        </button>
      `
    )}
  </div>
`;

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

const SlideNavigator = ({ slides, activeIndex, onSelect }) => html`
  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
    ${slides.map((slide, index) => {
      const isActive = index === activeIndex;
      return html`
        <button
          type="button"
          key=${slide.id}
          aria-pressed=${isActive}
          onClick=${() => onSelect(index)}
          className=${`group relative overflow-hidden rounded-2xl border ${
            isActive ? "border-lab-blue bg-white shadow-card" : "border-lab-border/80 bg-white/80"
          } text-left transition duration-200 hover:-translate-y-0.5`}
        >
          <div className="relative h-28 w-full overflow-hidden">
            <img
              src=${slide.product.image}
              alt=${slide.product.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <span className="absolute bottom-2 left-2 rounded-full border border-white/40 bg-slate-950/60 px-2 py-1 text-[10px] font-mono uppercase tracking-[0.35em] text-white">
              ${slide.eyebrow}
            </span>
          </div>
          <div className="p-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">${slide.product.label}</p>
            <p className="text-sm font-semibold text-slate-900">${slide.title}</p>
          </div>
        </button>
      `;
    })}
  </div>
`;

const SlideDeck = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [variants, setVariants] = useState(() =>
    slides.reduce((acc, slide) => {
      acc[slide.id] = slide.defaultVariant;
      return acc;
    }, {})
  );
  const [actionLog, setActionLog] = useState({});
  const [slideState, setSlideState] = useState(initialSlideState);

  const updateVariant = (slideId, variant) => setVariants((prev) => ({ ...prev, [slideId]: variant }));
  const goPrev = () => setActiveIndex((index) => Math.max(0, index - 1));
  const goNext = () => setActiveIndex((index) => Math.min(slides.length - 1, index + 1));
  const goToIndex = (index) => setActiveIndex(Math.max(0, Math.min(slides.length - 1, index)));
  const pushAction = (slideId, message) =>
    setActionLog((prev) => ({
      ...prev,
      [slideId]: { message, timestamp: Date.now() }
    }));
  const patchSlideState = (slideId, patch) => {
    setSlideState((prev) => {
      const current = prev[slideId] || initialSlideState[slideId] || {};
      const nextState = typeof patch === "function" ? patch(current) : { ...current, ...patch };
      return { ...prev, [slideId]: nextState };
    });
  };

  return html`
    <section id="demoDeck" className="space-y-8">
      <${SlideNavigator} slides=${slides} activeIndex=${activeIndex} onSelect=${goToIndex} />
      ${slides.map((slide, index) => {
        const isActive = index === activeIndex;
        const variant = variants[slide.id];
        const logEntry = actionLog[slide.id];
        return html`
          <article key=${slide.id} className=${isActive ? "block" : "hidden"}>
            <div className="rounded-3xl border border-lab-border bg-white/80 p-6 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-lab-border/70 pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-slate-500">${slide.eyebrow}</p>
                  <h2 className="text-2xl font-semibold text-slate-900">${slide.title}</h2>
                  <p className="text-sm text-slate-600">${slide.description}</p>
                </div>
                <${VariantToggle} value=${variant} onChange=${(value) => updateVariant(slide.id, value)} options=${slide.options} />
              </div>
              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <${ProductPanel} product=${slide.product} />
                <div className="pattern-panel space-y-4">
                  ${slide.renderPattern({
                    variant,
                    emitAction: (message) => pushAction(slide.id, message),
                    state: slideState[slide.id] || initialSlideState[slide.id],
                    updateState: (patch) => patchSlideState(slide.id, patch)
                  })}
                  ${logEntry
                    ? html`<div className="rounded-lg border border-lab-border/70 bg-slate-50/80 px-4 py-2 text-sm text-slate-600">
                        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-slate-400">Aktion protokolliert</p>
                        <p>${logEntry.message}</p>
                      </div>`
                    : null}
                </div>
              </div>
            </div>
          </article>
        `;
      })}
      <div className="flex items-center justify-between rounded-2xl border border-lab-border bg-white/80 p-4 shadow-sm">
        <button
          type="button"
          onClick=${goPrev}
          disabled=${activeIndex === 0}
          className="rounded-full border border-lab-border px-4 py-2 text-sm font-semibold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Zurück
        </button>
        <div className="font-mono text-[11px] uppercase tracking-[0.4em] text-slate-500">
          Demo <span className="text-slate-900">${activeIndex + 1}</span>/<span>${slides.length}</span>
        </div>
        <button
          type="button"
          onClick=${goNext}
          disabled=${activeIndex === slides.length - 1}
          className="rounded-full bg-lab-blue px-4 py-2 text-sm font-semibold text-white shadow disabled:cursor-not-allowed disabled:bg-slate-200"
        >
          Weiter
        </button>
      </div>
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
    { term: "Loss Aversion", desc: "Verlust wird stärker gewichtet als Gewinn." },
    { term: "Herdentrieb", desc: "Menschen folgen sichtbaren Mehrheiten." },
    { term: "Status-quo-Bias", desc: "Voreinstellungen werden selten geändert." },
    { term: "Friction Costs", desc: "Zusätzliche Schritte schrecken vom Abbruch ab." },
    { term: "Sunken-Cost", desc: "Wer bereits investiert hat, macht weiter." },
    { term: "Salienz", desc: "Auffällige Elemente steuern Aufmerksamkeit." },
    { term: "Guilt & Compliance", desc: "Schuldgefühle erhöhen Zustimmung." }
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

const Hero = ({ onOpenGlossary, onFocusDeck, onFocusIndex }) => html`
  <section className="mx-auto mb-16 max-w-5xl space-y-6">
    <p className="font-mono text-[11px] uppercase tracking-[0.45em] text-slate-500">Digital Forensic Lab</p>
    <div className="space-y-4">
      <h1 className="text-4xl font-semibold leading-tight text-slate-900 md:text-5xl">
        Klinische Analyse von 10 Dark-Pattern-Cases.
      </h1>
      <p className="text-lg text-slate-600">
        Die neue Navigator-Leiste macht jedes Pattern direkt klickbar – vom Cookie-Consent über Checkout bis zur
        Roach-Motel-Mitgliedschaft. Jede Demo reagiert live auf Button-Inputs, ganz ohne LocalStorage oder Build-Tooling.
      </p>
    </div>
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick=${onFocusDeck}
        className="rounded border border-lab-border bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-card"
      >
        Deck starten
      </button>
      <button
        type="button"
        onClick=${onFocusIndex}
        className="rounded border border-transparent bg-lab-blue/10 px-6 py-3 text-sm font-semibold text-lab-blue transition hover:bg-lab-blue/20"
      >
        Pattern Index
      </button>
      <button
        type="button"
        onClick=${onOpenGlossary}
        className="rounded border border-transparent bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        Pattern Glossary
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
                <h3 className="text-xl font-semibold text-slate-900">Digital Manipulation Index</h3>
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
          <h2 className="text-3xl font-semibold text-slate-900">10 Feldbefunde · Echtzeit protokolliert</h2>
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
  const [isGlossaryOpen, setGlossaryOpen] = useState(false);

  const focusElement = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return html`
    <${React.Fragment}>
      <${IntroOverlay} />
      <${GridBackdrop} />
      <${TopNav} />
      <main id="top" className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 lg:px-10">
        <${Hero}
          onOpenGlossary=${() => setGlossaryOpen(true)}
          onFocusDeck=${() => focusElement("demoDeck")}
          onFocusIndex=${() => focusElement("patternMatrix")}
        />
        <${SlideDeck} />
        <${SourcesSection} />
        <${PatternMatrix} />
      </main>
      <${SiteFooter} />
      <${PatternModal} isOpen=${isGlossaryOpen} onClose=${() => setGlossaryOpen(false)} />
    </${React.Fragment}>
  `;
};

const rootElement = document.getElementById("root");
createRoot(rootElement).render(html`<${App} />`);
