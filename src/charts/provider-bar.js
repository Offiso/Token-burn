import { Chart } from 'chart.js';
import { providers } from '../data/providers.js';
import { byProvider } from '../data/usage.js';
import { chartPalette } from '../lib/token-reader.js';
import { formatCompact, formatCurrencyCompact } from '../lib/format.js';

export function renderProviderBar(canvas, records, metric = 'tokens') {
  const providerData = byProvider(records);
  const { colors } = chartPalette(6);

  const labels = [];
  const values = [];
  const bgColors = [];

  for (const pd of providerData) {
    const provider = providers.find((p) => p.id === pd.providerId);
    const idx = providers.indexOf(provider);
    labels.push(provider?.name || pd.providerId);
    values.push(metric === 'tokens' ? pd.tokens : pd.cost);
    bgColors.push(colors[idx] || colors[0]);
  }

  return new Chart(canvas, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: metric === 'tokens' ? 'Tokens' : 'Cost ($)',
          data: values,
          backgroundColor: bgColors,
          borderRadius: 4,
          barThickness: 28,
        },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          ticks: {
            callback: (v) =>
              metric === 'tokens' ? formatCompact(v) : formatCurrencyCompact(v),
          },
        },
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (item) =>
              metric === 'tokens'
                ? `${formatCompact(item.raw)} tokens`
                : formatCurrencyCompact(item.raw),
          },
        },
      },
    },
  });
}
