import { getProvider } from '../data/providers.js';

export function providerBadgeHTML(providerId) {
  const provider = getProvider(providerId);
  if (!provider) return '';
  return `
    <span class="provider-badge" style="background: ${provider.color}18;">
      <span class="provider-badge__dot" style="background: ${provider.color};"></span>
      ${provider.name}
    </span>
  `;
}
