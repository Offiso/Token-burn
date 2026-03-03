/**
 * Renders stat cards into a container.
 * @param {HTMLElement} container
 * @param {Array<{label, value, icon, iconStyle, trend, trendDir}>} stats
 */
export function renderStatCards(container, stats) {
  container.innerHTML = stats
    .map(
      (s) => `
    <div class="stat-card">
      <div class="stat-card__header">
        <div class="stat-card__icon stat-card__icon--${s.iconStyle || 'primary'}">
          <i class="${s.icon} icon"></i>
        </div>
        ${
          s.trend != null
            ? `<span class="stat-card__trend stat-card__trend--${s.trendDir || 'up'}">${s.trendDir === 'up' ? '+' : ''}${s.trend}</span>`
            : ''
        }
      </div>
      <div class="stat-card__label">${s.label}</div>
      <div class="stat-card__value">${s.value}</div>
    </div>
  `,
    )
    .join('');
}
