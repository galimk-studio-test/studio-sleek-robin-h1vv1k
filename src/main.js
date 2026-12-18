import './styles.css';

const panels = Object.fromEntries(
  [...document.querySelectorAll('[data-state]')].map((panel) => [panel.dataset.state, panel]),
);

function showState(state) {
  for (const [name, panel] of Object.entries(panels)) {
    panel.classList.toggle('is-visible', name === state);
  }
}

// Static widget: no external data is loaded. Keep the normal content visible after
// the initial layout state, and allow the platform to deliver optional context.
let latestInstrumentTicker = null;

function initFdc3() {
  if (typeof window.fdc3 === 'undefined') return;
  try {
    window.fdc3.addContextListener('fdc3.instrument', (context) => {
      try {
        const ticker = context?.id?.ticker;
        if (typeof ticker === 'string' && ticker.trim().length > 0) {
          latestInstrumentTicker = ticker.trim();
        }
      } catch {
        // Ignore malformed context; the static widget remains usable.
      }
    });
  } catch {
    // FDC3 is optional in preview and standalone contexts.
  }
}

showState('loading');
initFdc3();
showState('data');

// CSS variables recalculate automatically; these listeners ensure the document's
// native color-scheme hint stays aligned with platform and OS theme changes.
function syncColorScheme() {
  document.documentElement.style.colorScheme = getComputedStyle(document.documentElement).colorScheme;
}

const themeObserver = new MutationObserver(syncColorScheme);
themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

const colorSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
colorSchemeQuery.addEventListener('change', syncColorScheme);
