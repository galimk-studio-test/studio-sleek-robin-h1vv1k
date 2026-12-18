import './styles.css';

const panels = {
  loading: document.querySelector('#loading-state'),
  empty: document.querySelector('#empty-state'),
  error: document.querySelector('#error-state'),
  stale: document.querySelector('#stale-state'),
  data: document.querySelector('#data-state')
};

function showState(state) {
  for (const [name, panel] of Object.entries(panels)) {
    panel.classList.toggle('is-visible', name === state);
  }
}

function applyThemeColors() {
  const heading = document.querySelector('.heading');
  heading.style.color = getComputedStyle(document.documentElement).getPropertyValue('--brand-green').trim();
}

showState('loading');
showState('data');
applyThemeColors();

const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
if (typeof colorScheme.addEventListener === 'function') {
  colorScheme.addEventListener('change', applyThemeColors);
} else if (typeof colorScheme.addListener === 'function') {
  colorScheme.addListener(applyThemeColors);
}

const themeObserver = new MutationObserver(applyThemeColors);
themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

function initFdc3() {
  if (typeof window.fdc3 === 'undefined') return;

  try {
    window.fdc3.addContextListener('fdc3.instrument', (context) => {
      try {
        // This heading is static and does not represent instrument context.
        void context;
      } catch {
        // Preserve widget availability if context handling fails.
      }
    });
  } catch {
    // FDC3 is optional in preview and standalone contexts.
  }
}

initFdc3();
