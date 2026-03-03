import { providers } from './providers.js';
import { users } from './users.js';

/**
 * Mulberry32 seeded PRNG — deterministic data across sessions.
 */
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rng = mulberry32(42);

function pick(arr) {
  return arr[Math.floor(rng() * arr.length)];
}

function weightedPick(items, weightKey) {
  const total = items.reduce((s, i) => s + i[weightKey], 0);
  let r = rng() * total;
  for (const item of items) {
    r -= item[weightKey];
    if (r <= 0) return item;
  }
  return items[items.length - 1];
}

/**
 * Generate ~1900 usage records over 90 days.
 */
export function generateUsageData() {
  const records = [];
  const now = new Date('2026-03-01T00:00:00Z');
  const startDate = new Date(now);
  startDate.setDate(startDate.getDate() - 89);

  for (let dayOffset = 0; dayOffset < 90; dayOffset++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + dayOffset);

    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const weekendFactor = isWeekend ? 0.35 : 1.0;

    // Slight upward trend over 90 days
    const trendFactor = 1.0 + (dayOffset / 90) * 0.3;

    for (const user of users) {
      for (const provider of providers) {
        // 65% skip rate for realism
        if (rng() < 0.65) continue;

        const baseTokens = 500 + rng() * 4500;
        const tokens = Math.round(
          baseTokens
          * user.intensity
          * provider.popularityWeight * 4
          * weekendFactor
          * trendFactor
        );

        if (tokens < 50) continue;

        const model = pick(provider.models);
        const cost = (tokens / 1_000_000) * model.pricePerMToken;

        records.push({
          date: date.toISOString().slice(0, 10),
          timestamp: new Date(date.getTime() + rng() * 86400000).toISOString(),
          userId: user.id,
          providerId: provider.id,
          modelId: model.id,
          tokens,
          cost: Math.round(cost * 10000) / 10000,
        });
      }
    }
  }

  return records.sort((a, b) => a.timestamp.localeCompare(b.timestamp));
}
