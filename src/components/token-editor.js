import { getToken, setToken, removeToken } from '../lib/token-reader.js';

const TOKEN_GROUPS = [
  {
    title: 'Brand Colors',
    tokens: [
      { name: '--color-brand-primary', type: 'color' },
      { name: '--color-brand-primary-hover', type: 'color' },
      { name: '--color-brand-secondary', type: 'color' },
    ],
  },
  {
    title: 'Semantic Colors',
    tokens: [
      { name: '--color-success', type: 'color' },
      { name: '--color-warning', type: 'color' },
      { name: '--color-error', type: 'color' },
      { name: '--color-info', type: 'color' },
    ],
  },
  {
    title: 'Surface Colors',
    tokens: [
      { name: '--color-bg-page', type: 'color' },
      { name: '--color-bg-card', type: 'color' },
      { name: '--color-bg-sidebar', type: 'color' },
      { name: '--color-bg-hover', type: 'color' },
    ],
  },
  {
    title: 'Text Colors',
    tokens: [
      { name: '--color-text-primary', type: 'color' },
      { name: '--color-text-secondary', type: 'color' },
      { name: '--color-text-tertiary', type: 'color' },
    ],
  },
  {
    title: 'Chart Colors',
    tokens: [
      { name: '--color-chart-1', type: 'color' },
      { name: '--color-chart-2', type: 'color' },
      { name: '--color-chart-3', type: 'color' },
      { name: '--color-chart-4', type: 'color' },
      { name: '--color-chart-5', type: 'color' },
      { name: '--color-chart-6', type: 'color' },
    ],
  },
  {
    title: 'Border Radius',
    tokens: [
      { name: '--radius-sm', type: 'range', min: 0, max: 16, unit: 'px' },
      { name: '--radius-md', type: 'range', min: 0, max: 20, unit: 'px' },
      { name: '--radius-lg', type: 'range', min: 0, max: 24, unit: 'px' },
      { name: '--radius-xl', type: 'range', min: 0, max: 32, unit: 'px' },
    ],
  },
];

function rgbToHex(rgb) {
  if (rgb.startsWith('#')) return rgb;
  const match = rgb.match(/\d+/g);
  if (!match || match.length < 3) return '#000000';
  const hex = match
    .slice(0, 3)
    .map((n) => parseInt(n, 10).toString(16).padStart(2, '0'))
    .join('');
  return `#${hex}`;
}

export function renderTokenEditor(container, { onUpdate } = {}) {
  let html = '';

  for (const group of TOKEN_GROUPS) {
    html += `<div class="token-editor-group">`;
    html += `<div class="token-editor-group__title">${group.title}</div>`;

    for (const token of group.tokens) {
      const currentValue = getToken(token.name);
      html += `<div class="token-editor-row">`;
      html += `<span class="token-editor-row__label">${token.name}</span>`;

      if (token.type === 'color') {
        const hexVal = rgbToHex(currentValue);
        html += `
          <div class="token-editor-row__input">
            <input type="color" value="${hexVal}" data-token="${token.name}" />
          </div>
          <span class="token-editor-row__value" data-value-for="${token.name}">${hexVal}</span>
        `;
      } else if (token.type === 'range') {
        const numVal = parseInt(currentValue, 10) || 0;
        html += `
          <div class="token-editor-row__input">
            <input type="range" min="${token.min}" max="${token.max}" value="${numVal}" data-token="${token.name}" data-unit="${token.unit || ''}" />
          </div>
          <span class="token-editor-row__value" data-value-for="${token.name}">${numVal}${token.unit || ''}</span>
        `;
      }

      html += `</div>`;
    }

    html += `</div>`;
  }

  container.innerHTML = html;

  // Bind event listeners
  container.querySelectorAll('input[data-token]').forEach((input) => {
    const tokenName = input.dataset.token;
    const valueDisplay = container.querySelector(`[data-value-for="${tokenName}"]`);

    input.addEventListener('input', () => {
      let value = input.value;
      if (input.type === 'range') {
        value = `${input.value}${input.dataset.unit || ''}`;
      }
      setToken(tokenName, value);
      if (valueDisplay) {
        valueDisplay.textContent = value;
      }
      if (onUpdate) onUpdate();
    });
  });
}

export function exportCSS() {
  const lines = [':root {'];
  for (const group of TOKEN_GROUPS) {
    lines.push(`  /* ${group.title} */`);
    for (const token of group.tokens) {
      const value = getToken(token.name);
      lines.push(`  ${token.name}: ${value};`);
    }
    lines.push('');
  }
  lines.push('}');
  return lines.join('\n');
}

export function resetTokens() {
  for (const group of TOKEN_GROUPS) {
    for (const token of group.tokens) {
      removeToken(token.name);
    }
  }
}
