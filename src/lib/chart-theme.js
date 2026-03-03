import { Chart } from 'chart.js';
import { getToken } from './token-reader.js';

/**
 * Applies CSS token–driven defaults to Chart.js globals.
 * Call on init and after every theme change.
 */
export function applyChartTheme() {
  const textPrimary = getToken('--color-text-primary');
  const textSecondary = getToken('--color-text-secondary');
  const textTertiary = getToken('--color-text-tertiary');
  const borderDefault = getToken('--color-border-default');
  const bgCard = getToken('--color-bg-card');
  const fontSans = getToken('--font-family-sans');

  // Global font
  Chart.defaults.font.family = fontSans || 'system-ui, sans-serif';
  Chart.defaults.font.size = 12;
  Chart.defaults.color = textSecondary;

  // Grid & borders
  Chart.defaults.scale.grid = {
    ...Chart.defaults.scale.grid,
    color: borderDefault,
    drawBorder: false,
  };
  Chart.defaults.scale.ticks = {
    ...Chart.defaults.scale.ticks,
    color: textTertiary,
  };

  // Tooltip
  Chart.defaults.plugins.tooltip = {
    ...Chart.defaults.plugins.tooltip,
    backgroundColor: bgCard,
    titleColor: textPrimary,
    bodyColor: textSecondary,
    borderColor: borderDefault,
    borderWidth: 1,
    padding: 12,
    cornerRadius: 6,
    caretSize: 0,
    titleFont: { weight: '600' },
  };

  // Legend
  Chart.defaults.plugins.legend = {
    ...Chart.defaults.plugins.legend,
    labels: {
      ...Chart.defaults.plugins.legend.labels,
      color: textSecondary,
      usePointStyle: true,
      padding: 16,
    },
  };
}

/**
 * Re-render all registered charts after theme change.
 */
export function rerenderAllCharts() {
  const registry = window.__chartRegistry;
  if (!registry) return;
  for (const entry of registry.values()) {
    if (entry.chart) {
      entry.chart.destroy();
    }
    entry.chart = entry.render();
  }
}
