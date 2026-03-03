import { Chart } from 'chart.js';
import { providers } from '../data/providers.js';
import { byProvider, totalTokens } from '../data/usage.js';
import { chartPalette } from '../lib/token-reader.js';
import { formatCompact, formatPercent } from '../lib/format.js';
import { getToken } from '../lib/token-reader.js';

export function renderProviderDonut(canvas, records) {
  const providerData = byProvider(records);
  const total = totalTokens(records);
  const { colors } = chartPalette(6);

  // Map provider data to chart order (matching providers array)
  const orderedData = providers.map((p) => {
    const found = providerData.find((d) => d.providerId === p.id);
    return found ? found.tokens : 0;
  });

  const textPrimary = getToken('--color-text-primary');
  const textSecondary = getToken('--color-text-secondary');

  return new Chart(canvas, {
    type: 'doughnut',
    data: {
      labels: providers.map((p) => p.name),
      datasets: [
        {
          data: orderedData,
          backgroundColor: colors,
          borderWidth: 0,
          hoverOffset: 8,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 12,
          },
        },
        tooltip: {
          usePointStyle: true,
          callbacks: {
            label: (item) => {
              const val = item.raw;
              const pct = val / total;
              return `${item.label}: ${formatCompact(val)} (${formatPercent(pct)})`;
            },
          },
        },
      },
    },
    plugins: [
      {
        id: 'centerText',
        beforeDraw(chart) {
          const { ctx, chartArea } = chart;
          if (!chartArea) return;
          const cx = (chartArea.left + chartArea.right) / 2;
          const cy = (chartArea.top + chartArea.bottom) / 2;
          ctx.save();
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = `bold 20px system-ui`;
          ctx.fillStyle = textPrimary;
          ctx.fillText(formatCompact(total), cx, cy - 10);
          ctx.font = `12px system-ui`;
          ctx.fillStyle = textSecondary;
          ctx.fillText('Total Tokens', cx, cy + 12);
          ctx.restore();
        },
      },
    ],
  });
}
