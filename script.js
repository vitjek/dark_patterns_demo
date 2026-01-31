const slides = Array.from(document.querySelectorAll('.slide'));
const slideIndexLabel = document.getElementById('slideIndex');
const slideTotalLabel = document.getElementById('slideTotal');
const prevSlideBtn = document.getElementById('prevSlide');
const nextSlideBtn = document.getElementById('nextSlide');
let currentSlideIndex = Math.max(0, slides.findIndex((slide) => slide.classList.contains('active')));

if (slideTotalLabel) {
  slideTotalLabel.textContent = slides.length.toString();
}

function showSlide(index) {
  if (index < 0 || index >= slides.length) return;
  slides[currentSlideIndex]?.classList.remove('active');
  currentSlideIndex = index;
  slides[currentSlideIndex].classList.add('active');
  if (slideIndexLabel) slideIndexLabel.textContent = (currentSlideIndex + 1).toString();
  if (prevSlideBtn) prevSlideBtn.disabled = currentSlideIndex === 0;
  if (nextSlideBtn) nextSlideBtn.disabled = currentSlideIndex === slides.length - 1;
  slides[currentSlideIndex].scrollIntoView({ behavior: 'smooth', block: 'start' });
}

prevSlideBtn?.addEventListener('click', () => showSlide(currentSlideIndex - 1));
nextSlideBtn?.addEventListener('click', () => showSlide(currentSlideIndex + 1));
showSlide(currentSlideIndex);

const checkoutDemo = document.getElementById('checkoutDemo');
const premiumAddon = document.getElementById('premiumAddon');
const hiddenFeeRow = document.getElementById('hiddenFeeRow');
const checkoutTotal = document.getElementById('checkoutTotal');
const checkoutHint = document.getElementById('checkoutHint');
const checkoutBuy = document.getElementById('checkoutBuy');
const fairAddon = document.getElementById('fairAddon');
const fairTotal = document.getElementById('fairCheckoutTotal');
const fairHint = document.getElementById('fairCheckoutHint');
const fairBuy = document.getElementById('fairCheckoutBuy');

const DARK_HINT_DEFAULT = 'Preisdetails folgen im nächsten Schritt ...';
const FAIR_HINT_DEFAULT = 'Alle Kosten transparent aufgelistet.';

const PRODUCT_PRICE = 49;
const SHIPPING_PRICE = 4.5;
const ADDON_PRICE = 7.5;
const FAIR_ADDON_PRICE = 5;
const HIDDEN_FEE = 5;

let darkHiddenFeeVisible = false;

function formatEuro(value) {
  return `${value.toFixed(2).replace('.', ',')} €`;
}

function updateDarkTotal() {
  if (!checkoutTotal) return;
  const addon = premiumAddon && premiumAddon.checked ? ADDON_PRICE : 0;
  const fee = darkHiddenFeeVisible ? HIDDEN_FEE : 0;
  checkoutTotal.textContent = formatEuro(PRODUCT_PRICE + SHIPPING_PRICE + addon + fee);
}

function updateFairTotal() {
  if (!fairTotal) return;
  const addon = fairAddon && fairAddon.checked ? FAIR_ADDON_PRICE : 0;
  fairTotal.textContent = formatEuro(PRODUCT_PRICE + SHIPPING_PRICE + addon);
}

function applyCheckoutMode(mode) {
  if (!checkoutDemo) return;
  checkoutDemo.dataset.variant = mode;

  if (mode === 'dark') {
    if (premiumAddon) premiumAddon.checked = true;
    if (!darkHiddenFeeVisible) {
      hiddenFeeRow?.classList.add('hidden');
      checkoutHint.textContent = DARK_HINT_DEFAULT;
    } else {
      hiddenFeeRow?.classList.remove('hidden');
    }
    updateDarkTotal();
  } else {
    if (fairAddon) fairAddon.checked = false;
    fairHint.textContent = FAIR_HINT_DEFAULT;
    updateFairTotal();
  }
}

updateDarkTotal();
updateFairTotal();
applyCheckoutMode('dark');

premiumAddon?.addEventListener('change', () => {
  updateDarkTotal();
});

fairAddon?.addEventListener('change', updateFairTotal);

checkoutBuy?.addEventListener('click', () => {
  if (!darkHiddenFeeVisible) {
    darkHiddenFeeVisible = true;
    hiddenFeeRow?.classList.remove('hidden');
    checkoutHint.textContent = 'Überraschung: Bearbeitungsgebühr wurde hinzugefügt.';
  } else {
    checkoutHint.textContent = 'Kauf ausgelöst – Zusatzkosten bleiben aktiv.';
  }
  updateDarkTotal();
});

fairBuy?.addEventListener('click', () => {
  fairHint.textContent = 'Vielen Dank! Alle Kosten waren transparent.';
});

document.querySelectorAll('[data-cookie-action]').forEach((button) => {
  button.addEventListener('click', () => {
    const action = button.dataset.cookieAction;
    const modal = button.closest('.cookie-modal');
    const panel = modal?.querySelector('.cookie-settings');

    if (action === 'settings' && panel) {
      panel.hidden = false;
    }
    if (action === 'reject' && panel) {
      panel.hidden = true;
    }
  });
});

document.querySelectorAll('[data-close-settings]').forEach((button) => {
  button.addEventListener('click', () => {
    const panel = button.closest('.cookie-settings');
    if (panel) panel.hidden = true;
  });
});

function applyModeToTarget(button) {
  const mode = button.dataset.mode;
  if (!mode) return;
  const targetSelector = button.dataset.target;
  const target = targetSelector ? document.querySelector(targetSelector) : button.closest('.pattern-panel');
  if (!target) return;
  target.setAttribute('data-variant', mode);

  if (target.id === 'checkoutDemo') {
    applyCheckoutMode(mode);
  }

  const group = button.closest('.mode-toggle');
  group?.querySelectorAll('.toggle-btn').forEach((btn) => {
    btn.classList.toggle('active', btn === button);
  });
}

document.querySelectorAll('.mode-toggle .toggle-btn').forEach((button) => {
  button.addEventListener('click', () => applyModeToTarget(button));
});
