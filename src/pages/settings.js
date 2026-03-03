import { Chart } from 'chart.js';
import { initApp, registerChart } from '../app.js';
import { renderThemePicker } from '../components/theme-picker.js';
import { renderTokenEditor, exportCSS, resetTokens } from '../components/token-editor.js';
import { renderStatCards } from '../components/stat-card.js';
import { chartPalette, getToken } from '../lib/token-reader.js';

initApp();

// Theme presets
renderThemePicker(document.getElementById('theme-presets'));

// Preview panel
function renderPreview() {
  const preview = document.getElementById('settings-preview');
  const { colors } = chartPalette(6);

  preview.innerHTML = `
    <div class="stat-card" style="margin-bottom: var(--spacing-4);">
      <div class="stat-card__header">
        <div class="stat-card__icon stat-card__icon--primary">
          <i class="fire icon"></i>
        </div>
        <span class="stat-card__trend stat-card__trend--up">+12%</span>
      </div>
      <div class="stat-card__label">Preview Stat</div>
      <div class="stat-card__value">1.2M</div>
    </div>
    <div style="height:150px; margin-bottom: var(--spacing-4);">
      <canvas id="preview-chart"></canvas>
    </div>
    <table class="ui celled table" style="font-size: var(--font-size-sm);">
      <thead><tr><th>Provider</th><th style="text-align:right;">Tokens</th></tr></thead>
      <tbody>
        <tr><td>OpenAI</td><td style="text-align:right;">542K</td></tr>
        <tr><td>Claude</td><td style="text-align:right;">398K</td></tr>
        <tr><td>Gemini</td><td style="text-align:right;">215K</td></tr>
      </tbody>
    </table>
  `;

  // Mini preview chart
  const canvas = document.getElementById('preview-chart');
  registerChart('preview-chart', () =>
    new Chart(canvas, {
      type: 'bar',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        datasets: [
          {
            data: [65, 42, 78, 55, 90],
            backgroundColor: colors.slice(0, 5),
            borderRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false } },
          y: { display: false },
        },
        plugins: { legend: { display: false } },
      },
    }),
  );
}

// Token editor
renderTokenEditor(document.getElementById('token-editor'), {
  onUpdate: () => renderPreview(),
});

// Copy CSS button
document.getElementById('copy-css-btn').addEventListener('click', () => {
  const css = exportCSS();
  navigator.clipboard.writeText(css).then(() => {
    const btn = document.getElementById('copy-css-btn');
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="check icon"></i> Copied!';
    setTimeout(() => {
      btn.innerHTML = original;
    }, 2000);
  });
});

// Reset button
document.getElementById('reset-tokens-btn').addEventListener('click', () => {
  resetTokens();
  renderTokenEditor(document.getElementById('token-editor'), {
    onUpdate: () => renderPreview(),
  });
  renderPreview();
});

renderPreview();
