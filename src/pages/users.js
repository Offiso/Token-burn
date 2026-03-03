import { Chart } from 'chart.js';
import { initApp, registerChart, unregisterChart } from '../app.js';
import { renderDataTable } from '../components/data-table.js';
import { userAvatarHTML } from '../components/user-avatar.js';
import { providerBadgeHTML } from '../components/provider-badge.js';
import { renderUserBar } from '../charts/user-bar.js';
import { providers } from '../data/providers.js';
import { getUser, users } from '../data/users.js';
import {
  getRecords,
  byUser,
  byDateAndUser,
  byProvider as byProviderFn,
  favoriteProvider,
} from '../data/usage.js';
import { chartPalette } from '../lib/token-reader.js';
import { formatCompact, formatCurrency } from '../lib/format.js';

initApp();

const records = getRecords(90);

// Top consumers bar chart
const barCanvas = document.getElementById('user-bar-chart');
registerChart('user-bar', () => renderUserBar(barCanvas, records));

// Leaderboard table
const userData = byUser(records);

renderDataTable(document.getElementById('leaderboard-table'), {
  columns: [
    {
      key: 'rank',
      label: '#',
      align: 'center',
      render: (v) => `<strong>${v}</strong>`,
    },
    {
      key: 'userId',
      label: 'User',
      render: (v) => {
        const user = getUser(v);
        return `
          <div style="display:flex;align-items:center;gap:8px;">
            ${userAvatarHTML(v, 'sm')}
            <div>
              <div style="font-weight:600;">${user?.name || v}</div>
              <div style="font-size:0.8em;color:var(--color-text-tertiary);">${user?.dept || ''}</div>
            </div>
          </div>
        `;
      },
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
      key: 'favProvider',
      label: 'Top Provider',
      render: (v) => (v ? providerBadgeHTML(v) : '-'),
    },
    {
      key: 'count',
      label: 'Requests',
      align: 'right',
      render: (v) => v.toLocaleString(),
    },
  ],
  data: userData.map((u, i) => ({
    ...u,
    rank: i + 1,
    favProvider: favoriteProvider(u.providers),
  })),
  defaultSort: 'tokens',
  onRowClick: (row) => showUserDetail(row.userId),
});

// User detail drill-down
let detailDonut = null;
let detailLine = null;

function showUserDetail(userId) {
  const panel = document.getElementById('user-detail-panel');
  const user = getUser(userId);
  panel.style.display = 'block';
  document.getElementById('user-detail-title').innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;">
      ${userAvatarHTML(userId, 'lg')}
      <div>
        <div>${user?.name || userId}</div>
        <div class="sub header">${user?.dept || ''}</div>
      </div>
    </div>
  `;

  // Filter records for this user
  const userRecords = records.filter((r) => r.userId === userId);
  const userByProvider = {};
  for (const r of userRecords) {
    userByProvider[r.providerId] = (userByProvider[r.providerId] || 0) + r.tokens;
  }

  const { colors } = chartPalette(6);

  // Donut
  if (detailDonut) detailDonut.destroy();
  const donutCanvas = document.getElementById('user-detail-donut');
  const donutData = providers.map(
    (p, i) => userByProvider[p.id] || 0,
  );
  detailDonut = new Chart(donutCanvas, {
    type: 'doughnut',
    data: {
      labels: providers.map((p) => p.name),
      datasets: [
        {
          data: donutData,
          backgroundColor: colors,
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: { position: 'bottom', labels: { padding: 8, font: { size: 11 } } },
      },
    },
  });

  // Line chart
  if (detailLine) detailLine.destroy();
  const lineCanvas = document.getElementById('user-detail-line');
  const dailyData = byDateAndUser(records, userId);
  detailLine = new Chart(lineCanvas, {
    type: 'line',
    data: {
      labels: dailyData.map((d) => d.date),
      datasets: [
        {
          label: 'Daily Tokens',
          data: dailyData.map((d) => d.tokens),
          borderColor: user?.color || colors[0],
          backgroundColor: (user?.color || colors[0]) + '22',
          fill: true,
          tension: 0.3,
          borderWidth: 2,
          pointRadius: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          display: false,
        },
        y: {
          ticks: { callback: (v) => formatCompact(v) },
        },
      },
      plugins: {
        legend: { display: false },
      },
    },
  });

  panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
