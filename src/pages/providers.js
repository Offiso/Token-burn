import { Chart } from 'chart.js';
import { initApp, registerChart, unregisterChart } from '../app.js';
import { renderDataTable } from '../components/data-table.js';
import { providerBadgeHTML } from '../components/provider-badge.js';
import { renderProviderBar } from '../charts/provider-bar.js';
import { renderCostTimeline } from '../charts/cost-timeline.js';
import { providers } from '../data/providers.js';
import {
  getRecords,
  byProvider,
  byModel,
  byDateAndProvider,
} from '../data/usage.js';
import { chartPalette } from '../lib/token-reader.js';
import { formatCompact, formatCurrency, formatCurrencyCompact } from '../lib/format.js';

initApp();

const records = getRecords(90);

// Provider cards with sparklines
function renderProviderCards() {
  const providerData = byProvider(records);
  const dateProviderData = byDateAndProvider(records);
  const container = document.getElementById('provider-cards');
  const { colors } = chartPalette(6);

  container.innerHTML = providers
    .map((p, i) => {
      const pd = providerData.find((d) => d.providerId === p.id);
      return `
      <div class="provider-card">
        <div class="provider-card__header">
          ${providerBadgeHTML(p.id)}
        </div>
        <div class="provider-card__stats">
          <div>
            <div class="provider-card__stat-label">Tokens</div>
            <div class="provider-card__stat-value">${formatCompact(pd?.tokens || 0)}</div>
          </div>
          <div>
            <div class="provider-card__stat-label">Cost</div>
            <div class="provider-card__stat-value">${formatCurrencyCompact(pd?.cost || 0)}</div>
          </div>
        </div>
        <div class="provider-card__sparkline">
          <canvas id="sparkline-${p.id}"></canvas>
        </div>
      </div>
    `;
    })
    .join('');

  // Render sparklines
  providers.forEach((p, i) => {
    const canvas = document.getElementById(`sparkline-${p.id}`);
    if (!canvas) return;

    const providerDates = dateProviderData
      .filter((d) => d.providerId === p.id)
      .sort((a, b) => a.date.localeCompare(b.date));

    registerChart(`sparkline-${p.id}`, () =>
      new Chart(canvas, {
        type: 'line',
        data: {
          labels: providerDates.map((d) => d.date),
          datasets: [
            {
              data: providerDates.map((d) => d.tokens),
              borderColor: colors[i],
              backgroundColor: 'transparent',
              borderWidth: 1.5,
              pointRadius: 0,
              tension: 0.4,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: { display: false },
            y: { display: false },
          },
          plugins: {
            legend: { display: false },
            tooltip: { enabled: false },
          },
        },
      }),
    );
  });
}

// Provider bar chart with toggle
let currentMetric = 'tokens';

function renderBarChart() {
  const canvas = document.getElementById('provider-bar-chart');
  registerChart('provider-bar', () => renderProviderBar(canvas, records, currentMetric));
}

// Toggle buttons
document.querySelectorAll('[data-metric]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-metric]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentMetric = btn.dataset.metric;
    renderBarChart();
  });
});

// Cost timeline
function renderCostChart() {
  const canvas = document.getElementById('cost-timeline-chart');
  registerChart('cost-timeline', () => renderCostTimeline(canvas, records));
}

// Cost table
function renderCostTable() {
  const modelData = byModel(records);
  renderDataTable(document.getElementById('cost-table'), {
    columns: [
      {
        key: 'providerName',
        label: 'Provider',
        render: (val, row) => providerBadgeHTML(row.providerId),
      },
      { key: 'modelName', label: 'Model' },
      {
        key: 'pricePerMToken',
        label: '$/M Tokens',
        align: 'right',
        render: (v) => `$${v.toFixed(2)}`,
      },
      {
        key: 'tokens',
        label: 'Tokens',
        align: 'right',
        render: (v) => formatCompact(v),
      },
      {
        key: 'cost',
        label: 'Cost',
        align: 'right',
        render: (v) => formatCurrency(v),
      },
      {
        key: 'count',
        label: 'Requests',
        align: 'right',
        render: (v) => v.toLocaleString(),
      },
    ],
    data: modelData,
    defaultSort: 'cost',
  });
}

renderProviderCards();
renderBarChart();
renderCostChart();
renderCostTable();
