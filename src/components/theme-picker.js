import { getTheme, setTheme } from '../app.js';

const themes = [
  {
    id: 'light',
    name: 'Light',
    preview: 'linear-gradient(135deg, #fafaf9 0%, #e7e5e4 50%, #c2410c 100%)',
  },
  {
    id: 'dark',
    name: 'Dark',
    preview: 'linear-gradient(135deg, #0c0a09 0%, #1c1917 50%, #f97316 100%)',
  },
  {
    id: 'high-contrast',
    name: 'High Contrast',
    preview: 'linear-gradient(135deg, #ffffff 0%, #000000 50%, #c2410c 100%)',
  },
];

export function renderThemePicker(container) {
  const currentTheme = getTheme();

  container.innerHTML = themes
    .map(
      (t) => `
    <div class="theme-preset-card ${t.id === currentTheme ? 'active' : ''}" data-theme-id="${t.id}">
      <div class="theme-preset-card__preview" style="background: ${t.preview};"></div>
      <div class="theme-preset-card__name">${t.name}</div>
    </div>
  `,
    )
    .join('');

  container.querySelectorAll('.theme-preset-card').forEach((card) => {
    card.addEventListener('click', () => {
      const theme = card.dataset.themeId;
      setTheme(theme);
      container.querySelectorAll('.theme-preset-card').forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
    });
  });
}
