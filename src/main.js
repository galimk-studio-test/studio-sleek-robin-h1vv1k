import './styles.css';

const heading = document.querySelector('h1');

function reapplyThemeColors() {
  if (!heading) return;
  heading.style.color = getComputedStyle(document.documentElement)
    .getPropertyValue('--brand-blue')
    .trim();
}

// CSS handles the static surface; reapply the computed accent on runtime theme changes.
const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
if (typeof colorScheme.addEventListener === 'function') {
  colorScheme.addEventListener('change', reapplyThemeColors);
} else {
  colorScheme.addListener(reapplyThemeColors);
}

const themeObserver = new MutationObserver(reapplyThemeColors);
themeObserver.observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['data-theme'],
});
reapplyThemeColors();

// No entity context is relevant for this static heading-only widget.
if (typeof window.fdc3 !== 'undefined') {
  // FDC3 is available, but there is no context to listen for or broadcast.
}
