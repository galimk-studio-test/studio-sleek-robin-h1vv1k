import './styles.css';

const statePanels = Array.from(document.querySelectorAll('.state-panel'));

/** @param {'loading'|'empty'|'error'|'stale'|'data'} state */
function showState(state) {
  for (const panel of statePanels) {
    panel.classList.toggle('is-visible', panel.dataset.state === state);
  }
}

// The static heading is immediately available and needs no connector or external data.
showState('loading');
showState('data');

const root = document.documentElement;
const heading = document.querySelector('h1');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

function applyTheme() {
  if (heading instanceof HTMLElement) {
    heading.style.color = getComputedStyle(root).getPropertyValue('--brand-purple').trim();
  }
}

// Re-apply the dynamically resolved theme color on OS or platform theme changes.
prefersDark.addEventListener?.('change', applyTheme);
const themeObserver = new MutationObserver(applyTheme);
themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
applyTheme();
