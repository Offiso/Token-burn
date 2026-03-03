import { Chart } from 'chart.js';
import { getUser } from '../data/users.js';
import { getProviderColor } from '../data/providers.js';
import { topN, favoriteProvider } from '../data/usage.js';
import { formatCompact } from '../lib/format.js';

export function renderUserBar(canvas, records) {
  const top = topN(records, 10);

  const labels = top.map((u) => getUser(u.userId)?.name || u.userId);
  const values = top.map((u) => u.tokens);
  const bgColors = top.map((u) => {
    const fav = favoriteProvider(u.providers);
    return fav ? getProviderColor(fav) : '#888';
  });

  return new Chart(canvas, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: 'Tokens',
          data: values,
          backgroundColor: bgColors,
          borderRadius: 4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          ticks: {
            callback: (v) => formatCompact(v),
          },
        },
        x: {
          ticks: {
            maxRotation: 45,
          },
        },
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (item) => `${formatCompact(item.raw)} tokens`,
          },
        },
      },
    },
  });
}
