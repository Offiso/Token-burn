import { Chart } from 'chart.js';
import { providers } from '../data/providers.js';
import { byDateAndProvider } from '../data/usage.js';
import { chartPalette } from '../lib/token-reader.js';
import { formatCompact, formatDate } from '../lib/format.js';

export function renderBurnTimeline(canvas, records) {
  const data = byDateAndProvider(records);
  const dates = [...new Set(data.map((d) => d.date))].sort();
  const { colors, alphas } = chartPalette(6);

  const datasets = providers.map((provider, i) => {
    const providerData = new Map(
      data.filter((d) => d.providerId === provider.id).map((d) => [d.date, d.tokens]),
    );

    return {
      label: provider.name,
      data: dates.map((date) => providerData.get(date) || 0),
      borderColor: colors[i],
      backgroundColor: alphas[i],
      fill: true,
      tension: 0.3,
      borderWidth: 2,
      pointRadius: 0,
      pointHoverRadius: 4,
    };
  });

  return new Chart(canvas, {
    type: 'line',
    data: {
      labels: dates,
      datasets,
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false,
      },
      scales: {
        x: {
          ticks: {
            callback: (_, i) => (i % 7 === 0 ? formatDate(dates[i]) : ''),
            maxRotation: 0,
          },
        },
        y: {
          stacked: true,
          ticks: {
            callback: (v) => formatCompact(v),
          },
        },
      },
      plugins: {
        tooltip: {
          usePointStyle: true,
          callbacks: {
            title: (items) => formatDate(dates[items[0].dataIndex], 'MMM d, yyyy'),
            label: (item) => `${item.dataset.label}: ${formatCompact(item.raw)}`,
          },
        },
        legend: {
          position: 'bottom',
        },
      },
    },
  });
}
