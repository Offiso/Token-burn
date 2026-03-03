import { initApp, registerChart } from '../app.js';
import { renderStatCards } from '../components/stat-card.js';
import { providerBadgeHTML } from '../components/provider-badge.js';
import { userAvatarHTML } from '../components/user-avatar.js';
import { renderBurnTimeline } from '../charts/burn-timeline.js';
import { renderProviderDonut } from '../charts/provider-donut.js';
import {
  getRecords,
  totalTokens,
  totalCost,
  uniqueUsers,
  topProvider,
  byProvider,
  recentRecords,
} from '../data/usage.js';
import { getUser, users } from '../data/users.js';
import { getProvider, providers } from '../data/providers.js';
import { formatCompact, formatCurrency, formatRelative } from '../lib/format.js';

let currentDays = 30;
let currentProviderFilter = 'all';
let currentUserFilter = 'all';

// Populate activity filter dropdown menus before initApp binds handlers
function populateFilterMenus() {
  const providerMenu = document.querySelector('#activity-provider-filter .menu');
  const userMenu = document.querySelector('#activity-user-filter .menu');

  if (providerMenu) {
    providers.forEach((p) => {
      const item = document.createElement('div');
      item.className = 'item';
      item.dataset.value = p.id;
      item.textContent = p.name;
      providerMenu.appendChild(item);
    });
  }

  if (userMenu) {
    users.forEach((u) => {
      const item = document.createElement('div');
      item.className = 'item';
      item.dataset.value = u.id;
      item.textContent = u.name;
      userMenu.appendChild(item);
    });
  }
}

populateFilterMenus();
initApp();

function renderDashboard() {
  const records = getRecords(currentDays);
  const total = totalTokens(records);
  const cost = totalCost(records);
  const activeUsers = uniqueUsers(records);
  const top = topProvider(records);

  // Stat cards
  renderStatCards(document.getElementById('stat-cards'), [
    {
      label: 'Total Tokens Burned',
      value: formatCompact(total),
      icon: 'fire',
      iconStyle: 'primary',
      trend: '12.3%',
      trendDir: 'up',
    },
    {
      label: 'Total Cost',
      value: formatCurrency(cost),
      icon: 'dollar sign',
      iconStyle: 'success',
      trend: '8.7%',
      trendDir: 'up',
    },
    {
      label: 'Active Users',
      value: activeUsers.toString(),
      icon: 'users',
      iconStyle: 'info',
    },
    {
      label: 'Top Provider',
      value: top?.name || 'N/A',
      icon: 'trophy',
      iconStyle: 'warning',
    },
  ]);

  // Burn timeline chart
  const burnCanvas = document.getElementById('burn-timeline-chart');
  registerChart('burn-timeline', () => renderBurnTimeline(burnCanvas, records));

  // Provider donut chart
  const donutCanvas = document.getElementById('provider-donut-chart');
  registerChart('provider-donut', () => renderProviderDonut(donutCanvas, records));

  // Activity feed
  renderActivityFeed(getFilteredActivity());
}

function getFilteredActivity() {
  let records = recentRecords(50);
  if (currentProviderFilter !== 'all') {
    records = records.filter((r) => r.providerId === currentProviderFilter);
  }
  if (currentUserFilter !== 'all') {
    records = records.filter((r) => r.userId === currentUserFilter);
  }
  return records.slice(0, 10);
}

function renderActivityFeed(records) {
  const feed = document.getElementById('activity-feed');
  feed.innerHTML = records
    .map((r) => {
      const user = getUser(r.userId);
      const provider = getProvider(r.providerId);
      return `
      <div class="event">
        <div class="label">
          ${userAvatarHTML(r.userId, 'sm')}
        </div>
        <div class="content">
          <div class="summary">
            ${user?.name || r.userId} used ${providerBadgeHTML(r.providerId)}
            <div class="date">${formatRelative(r.timestamp)}</div>
          </div>
          <div class="extra text">
            ${formatCompact(r.tokens)} tokens via ${provider?.models.find((m) => m.id === r.modelId)?.name || r.modelId}
          </div>
        </div>
      </div>
    `;
    })
    .join('');
}

// Date range change handler
const dropdown = document.getElementById('date-range-dropdown');
if (dropdown) {
  const input = dropdown.querySelector('input[type="hidden"]');
  if (input) {
    input.addEventListener('change', () => {
      currentDays = parseInt(input.value, 10);
      renderDashboard();
    });
  }
}

// Activity filter change handlers
const providerFilter = document.getElementById('activity-provider-filter');
if (providerFilter) {
  const input = providerFilter.querySelector('input[type="hidden"]');
  if (input) {
    input.addEventListener('change', () => {
      currentProviderFilter = input.value;
      renderActivityFeed(getFilteredActivity());
    });
  }
}

const userFilter = document.getElementById('activity-user-filter');
if (userFilter) {
  const input = userFilter.querySelector('input[type="hidden"]');
  if (input) {
    input.addEventListener('change', () => {
      currentUserFilter = input.value;
      renderActivityFeed(getFilteredActivity());
    });
  }
}

renderDashboard();
