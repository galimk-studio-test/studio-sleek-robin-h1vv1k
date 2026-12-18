import './styles.css';

const panels = new Map(
  [...document.querySelectorAll('.state-panel')].map((panel) => [panel.dataset.state, panel]),
);

/** @param {'loading' | 'empty' | 'error' | 'stale' | 'data'} state */
function showState(state) {
  for (const [name, panel] of panels) {
    panel.classList.toggle('is-visible', name === state);
  }
}

function refreshThemeColor() {
  const heading = document.getElementById('heading');
  if (!heading) return;
  const red = getComputedStyle(document.documentElement).getPropertyValue('--color-destructive').trim();
  if (red) heading.style.color = red;
}

showState('data');
refreshThemeColor();

const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
colorScheme.addEventListener('change', refreshThemeColor);

const themeObserver = new MutationObserver(refreshThemeColor);
themeObserver.observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['data-theme'],
});
