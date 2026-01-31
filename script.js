const STORAGE_KEY = 'darkPatternsStats';
const BASE_STATS = {
  cookie: { accept: 0, reject: 0, settings: 0 },
  checkout: { buy: 0, addonRemoved: 0, feeReveal: 0 }
};

const formatEuro = (value) => `${value.toFixed(2).replace('.', ',')} €`;

function cloneStats(section) {
  return { ...section };
}

function createDefaultStats() {
  return {
    cookie: cloneStats(BASE_STATS.cookie),
    checkout: cloneStats(BASE_STATS.checkout)
  };
}

function loadStats() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        cookie: { ...BASE_STATS.cookie, ...(parsed.cookie || {}) },
        checkout: { ...BASE_STATS.checkout, ...(parsed.checkout || {}) }
      };
    }
  } catch (err) {
    console.warn('Konnte gespeicherte Daten nicht laden.', err);
  }
  return createDefaultStats();
}

function saveStats() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch (err) {
    console.warn('Konnte Daten nicht speichern.', err);
  }
}

const stats = loadStats();

const cookieStatsBox = document.getElementById('cookieStats');
const checkoutStatsBox = document.getElementById('checkoutStats');

function updateCookieStats() {
  if (!cookieStatsBox) return;
  cookieStatsBox.querySelector('[data-stat="cookie-accept"]').textContent = stats.cookie.accept;
  cookieStatsBox.querySelector('[data-stat="cookie-reject"]').textContent = stats.cookie.reject;
  cookieStatsBox.querySelector('[data-stat="cookie-settings"]').textContent = stats.cookie.settings;
}

function updateCheckoutStats() {
  if (!checkoutStatsBox) return;
  checkoutStatsBox.querySelector('[data-stat="checkout-buy"]').textContent = stats.checkout.buy;
  checkoutStatsBox.querySelector('[data-stat="checkout-addon"]').textContent = stats.checkout.addonRemoved;
  checkoutStatsBox.querySelector('[data-stat="checkout-fee"]').textContent = stats.checkout.feeReveal;
}

updateCookieStats();
updateCheckoutStats();

const checkoutDemo = document.getElementById('checkoutDemo');
const addonToggle = document.getElementById('premiumAddon');
const hiddenFeeRow = document.getElementById('hiddenFeeRow');
const checkoutTotal = document.getElementById('checkoutTotal');
const checkoutHint = document.getElementById('checkoutHint');
const checkoutBuy = document.getElementById('checkoutBuy');

const PRODUCT_PRICE = 49;
const SHIPPING_PRICE = 4.5;
const ADDON_PRICE = 7.5;
const HIDDEN_FEE = 5;

let currentCheckoutMode = 'dark';
let hiddenFeeRevealed = false;
let addonWasChecked = true;

function updateCheckoutTotal() {
  if (!checkoutTotal) return;
  const addon = addonToggle && addonToggle.checked ? ADDON_PRICE : 0;
  const fee = currentCheckoutMode === 'fair' || hiddenFeeRevealed ? HIDDEN_FEE : 0;
  const total = PRODUCT_PRICE + SHIPPING_PRICE + addon + fee;
  checkoutTotal.textContent = formatEuro(total);
}

function applyCheckoutMode(mode) {
  if (!checkoutDemo) return;
  currentCheckoutMode = mode;
  checkoutDemo.classList.toggle('show-fair', mode === 'fair');
  checkoutDemo.classList.toggle('show-dark', mode === 'dark');

  if (mode === 'dark') {
    if (addonToggle) addonToggle.checked = true;
    hiddenFeeRevealed = false;
    hiddenFeeRow?.classList.add('hidden');
    checkoutHint.textContent = 'Preisdetails folgen im nächsten Schritt ...';
  } else {
    if (addonToggle) addonToggle.checked = false;
    hiddenFeeRevealed = true;
    hiddenFeeRow?.classList.remove('hidden');
    checkoutHint.textContent = 'Alle Kosten transparent aufgelistet.';
  }

  addonWasChecked = addonToggle ? addonToggle.checked : false;
  updateCheckoutTotal();
}

applyCheckoutMode('dark');

addonToggle?.addEventListener('change', () => {
  if (addonWasChecked && !addonToggle.checked) {
    stats.checkout.addonRemoved += 1;
    updateCheckoutStats();
    saveStats();
  }
  addonWasChecked = addonToggle.checked;
  updateCheckoutTotal();
});

checkoutBuy?.addEventListener('click', () => {
  stats.checkout.buy += 1;
  let feeJustRevealed = false;
  if (currentCheckoutMode === 'dark' && !hiddenFeeRevealed) {
    hiddenFeeRevealed = true;
    feeJustRevealed = true;
    hiddenFeeRow?.classList.remove('hidden');
    stats.checkout.feeReveal += 1;
    checkoutHint.textContent = 'Überraschung: Bearbeitungsgebühr wurde hinzugefügt.';
  }
  updateCheckoutStats();
  updateCheckoutTotal();
  saveStats();
  if (!feeJustRevealed) {
    checkoutHint.textContent = currentCheckoutMode === 'fair'
      ? 'Vielen Dank! Alle Kosten waren transparent.'
      : 'Kauf ausgelöst – Zusatzkosten bleiben aktiv.';
  }
});

function findSettingsPanel(button) {
  return button.closest('.cookie-modal')?.querySelector('.cookie-settings');
}

function handleCookieAction(action, button) {
  switch (action) {
    case 'accept':
      stats.cookie.accept += 1;
      break;
    case 'reject':
      stats.cookie.reject += 1;
      break;
    case 'settings':
      stats.cookie.settings += 1;
      break;
    default:
      return;
  }

  const panel = findSettingsPanel(button);
  if (action === 'settings' && panel) {
    panel.hidden = false;
  }
  if (action === 'reject' && panel) {
    panel.hidden = true;
  }

  updateCookieStats();
  saveStats();
}

function closeCookiePanel(button) {
  const panel = button.closest('.cookie-settings');
  if (panel) {
    panel.hidden = true;
  }
}

function resetSection(section) {
  if (!section || !BASE_STATS[section]) return;
  stats[section] = cloneStats(BASE_STATS[section]);
  saveStats();
  updateCookieStats();
  updateCheckoutStats();
}

function applyModeToTarget(button) {
  const mode = button.dataset.mode;
  if (!mode) return;
  const targetSelector = button.dataset.target;
  let target = null;
  if (targetSelector) {
    target = document.querySelector(targetSelector);
  } else {
    target = button.closest('.toggle-scope');
  }
  if (!target) return;
  target.classList.toggle('show-fair', mode === 'fair');
  target.classList.toggle('show-dark', mode === 'dark');

  if (target.id === 'checkoutDemo') {
    applyCheckoutMode(mode);
  }

  const group = button.closest('.mode-toggle');
  group?.querySelectorAll('.toggle-btn').forEach((btn) => {
    btn.classList.toggle('active', btn === button);
  });
}

function initializeToggles() {
  document.querySelectorAll('.mode-toggle .toggle-btn').forEach((button) => {
    button.addEventListener('click', () => applyModeToTarget(button));
  });
}

initializeToggles();

const cookieButtons = document.querySelectorAll('[data-cookie-action]');
cookieButtons.forEach((button) => {
  button.addEventListener('click', () => handleCookieAction(button.dataset.cookieAction, button));
});

const closeButtons = document.querySelectorAll('[data-close-settings]');
closeButtons.forEach((button) => {
  button.addEventListener('click', () => closeCookiePanel(button));
});

document.querySelectorAll('[data-reset]').forEach((button) => {
  button.addEventListener('click', () => resetSection(button.dataset.reset));
});
