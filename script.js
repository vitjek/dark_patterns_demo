const introOverlay = document.getElementById('intro-overlay');
const introCanvas = document.getElementById('introCanvas');
const introSkip = document.getElementById('introSkip');
let introTimeoutId = null;

function hideIntroOverlay() {
  if (!introOverlay) return;
  cancelAnimationFrame(shaderScene.animationId);
  shaderScene.dispose();
  introOverlay.classList.add('hidden');
  setTimeout(() => {
    introOverlay.remove();
  }, 700);
}

introSkip?.addEventListener('click', hideIntroOverlay);

const shaderScene = (() => {
  if (!introCanvas || !window.THREE) {
    return { animationId: 0, dispose: () => {} };
  }

  const { THREE: T } = window;
  const camera = new T.Camera();
  camera.position.z = 1;

  const scene = new T.Scene();
  const geometry = new T.PlaneGeometry(2, 2);

  const uniforms = {
    time: { value: 1.0 },
    resolution: { value: new T.Vector2() }
  };

  const material = new T.ShaderMaterial({
    uniforms,
    vertexShader: `
      void main() {
        gl_Position = vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      #define PI 3.14159265359
      precision highp float;
      uniform vec2 resolution;
      uniform float time;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);
        float t = time * 0.05;
        float lineWidth = 0.002;
        vec3 color = vec3(0.0);
        for(int j = 0; j < 3; j++){
          for(int i = 0; i < 5; i++){
            color[j] += lineWidth * float(i*i) / abs(fract(t - 0.01*float(j) + float(i)*0.01)*5.0 - length(uv) + mod(uv.x + uv.y, 0.2));
          }
        }
        gl_FragColor = vec4(color, 1.0);
      }
    `
  });

  const mesh = new T.Mesh(geometry, material);
  scene.add(mesh);

  const renderer = new T.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  introCanvas.appendChild(renderer.domElement);

  function onResize() {
    const width = introCanvas.clientWidth || window.innerWidth;
    const height = introCanvas.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    uniforms.resolution.value.set(renderer.domElement.width, renderer.domElement.height);
  }

  window.addEventListener('resize', onResize);
  onResize();

  const shaderState = {
    animationId: 0,
    dispose() {
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    }
  };

  function animate() {
    shaderState.animationId = requestAnimationFrame(animate);
    uniforms.time.value += 0.05;
    renderer.render(scene, camera);
  }

  animate();
  introTimeoutId = window.setTimeout(hideIntroOverlay, 3500);
  return shaderState;
})();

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
  if (group) {
    group.setAttribute('data-mode', mode);
  }
  group?.querySelectorAll('.toggle-btn').forEach((btn) => {
    btn.classList.toggle('active', btn === button);
  });
}

document.querySelectorAll('.mode-toggle .toggle-btn').forEach((button) => {
  button.addEventListener('click', () => applyModeToTarget(button));
});

document.querySelectorAll('.mode-toggle').forEach((group) => {
  const activeButton = group.querySelector('.toggle-btn.active');
  if (activeButton) {
    group.setAttribute('data-mode', activeButton.dataset.mode || 'dark');
  }
});
