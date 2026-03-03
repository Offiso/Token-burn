import {
  Chart,
  LineController,
  BarController,
  DoughnutController,
  LineElement,
  BarElement,
  ArcElement,
  PointElement,
  LinearScale,
  CategoryScale,
  TimeScale,
  Filler,
  Legend,
  Tooltip,
  Title,
} from 'chart.js';
import 'chartjs-adapter-date-fns';

import { renderSidebar } from './components/sidebar.js';
import { applyChartTheme, rerenderAllCharts } from './lib/chart-theme.js';

// Register Chart.js components
Chart.register(
  LineController,
  BarController,
  DoughnutController,
  LineElement,
  BarElement,
  ArcElement,
  PointElement,
  LinearScale,
  CategoryScale,
  TimeScale,
  Filler,
  Legend,
  Tooltip,
  Title,
);

// Chart registry: Map<id, { chart, render }>
window.__chartRegistry = new Map();

export function registerChart(id, renderFn) {
  const existing = window.__chartRegistry.get(id);
  if (existing?.chart) {
    existing.chart.destroy();
  }
  const chart = renderFn();
  window.__chartRegistry.set(id, { chart, render: renderFn });
  return chart;
}

export function unregisterChart(id) {
  const entry = window.__chartRegistry.get(id);
  if (entry?.chart) {
    entry.chart.destroy();
  }
  window.__chartRegistry.delete(id);
}

// Theme management
const THEME_KEY = 'tokenburn-theme';

export function getTheme() {
  return localStorage.getItem(THEME_KEY) || 'light';
}

export function setTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
  document.documentElement.setAttribute('data-theme', theme === 'light' ? '' : theme);
  applyChartTheme();
  rerenderAllCharts();
}

function initTheme() {
  const theme = getTheme();
  if (theme !== 'light') {
    document.documentElement.setAttribute('data-theme', theme);
  }
  applyChartTheme();
}

// Custom dropdown (no jQuery needed)
export function initDropdowns() {
  document.querySelectorAll('.ui.dropdown').forEach((dropdown) => {
    const text = dropdown.querySelector('.text');
    const menu = dropdown.querySelector('.menu');
    const input = dropdown.querySelector('input[type="hidden"]');

    if (!menu) return;

    dropdown.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('active');
      dropdown.classList.toggle('visible');
      menu.classList.toggle('visible');
      menu.classList.toggle('transition');
    });

    menu.querySelectorAll('.item').forEach((item) => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.querySelectorAll('.item').forEach((i) => i.classList.remove('active'));
        item.classList.add('active');
        if (text) text.textContent = item.textContent;
        if (input) {
          input.value = item.dataset.value;
          input.dispatchEvent(new Event('change'));
        }
        dropdown.classList.remove('active', 'visible');
        menu.classList.remove('visible', 'transition');
      });
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.ui.dropdown.active').forEach((dd) => {
      dd.classList.remove('active', 'visible');
      dd.querySelector('.menu')?.classList.remove('visible', 'transition');
    });
  });
}

// Bootstrap
export function initApp() {
  initTheme();
  const sidebar = document.getElementById('sidebar');
  if (sidebar) renderSidebar(sidebar);
  initDropdowns();
}
