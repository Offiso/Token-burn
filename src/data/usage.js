import { generateUsageData } from './generator.js';
import { getProvider, getModel } from './providers.js';
import { getUser } from './users.js';

// Generate once, reuse everywhere
const allRecords = generateUsageData();

export function getRecords(days = 90) {
  if (days >= 90) return allRecords;
  const cutoff = new Date('2026-03-01');
  cutoff.setDate(cutoff.getDate() - days);
  const cutoffStr = cutoff.toISOString().slice(0, 10);
  return allRecords.filter((r) => r.date >= cutoffStr);
}

export function totalTokens(records) {
  return records.reduce((sum, r) => sum + r.tokens, 0);
}

export function totalCost(records) {
  return records.reduce((sum, r) => sum + r.cost, 0);
}

export function uniqueUsers(records) {
  return new Set(records.map((r) => r.userId)).size;
}

export function byProvider(records) {
  const map = {};
  for (const r of records) {
    if (!map[r.providerId]) {
      map[r.providerId] = { providerId: r.providerId, tokens: 0, cost: 0, count: 0 };
    }
    map[r.providerId].tokens += r.tokens;
    map[r.providerId].cost += r.cost;
    map[r.providerId].count += 1;
  }
  return Object.values(map).sort((a, b) => b.tokens - a.tokens);
}

export function byUser(records) {
  const map = {};
  for (const r of records) {
    if (!map[r.userId]) {
      map[r.userId] = { userId: r.userId, tokens: 0, cost: 0, count: 0, providers: {} };
    }
    map[r.userId].tokens += r.tokens;
    map[r.userId].cost += r.cost;
    map[r.userId].count += 1;
    map[r.userId].providers[r.providerId] = (map[r.userId].providers[r.providerId] || 0) + r.tokens;
  }
  return Object.values(map).sort((a, b) => b.tokens - a.tokens);
}

export function byDate(records) {
  const map = {};
  for (const r of records) {
    if (!map[r.date]) {
      map[r.date] = { date: r.date, tokens: 0, cost: 0, count: 0 };
    }
    map[r.date].tokens += r.tokens;
    map[r.date].cost += r.cost;
    map[r.date].count += 1;
  }
  return Object.values(map).sort((a, b) => a.date.localeCompare(b.date));
}

export function byDateAndProvider(records) {
  const map = {};
  for (const r of records) {
    const key = `${r.date}|${r.providerId}`;
    if (!map[key]) {
      map[key] = { date: r.date, providerId: r.providerId, tokens: 0, cost: 0 };
    }
    map[key].tokens += r.tokens;
    map[key].cost += r.cost;
  }
  return Object.values(map).sort((a, b) => a.date.localeCompare(b.date));
}

export function byDateAndUser(records, userId) {
  const map = {};
  for (const r of records) {
    if (r.userId !== userId) continue;
    if (!map[r.date]) {
      map[r.date] = { date: r.date, tokens: 0, cost: 0 };
    }
    map[r.date].tokens += r.tokens;
    map[r.date].cost += r.cost;
  }
  return Object.values(map).sort((a, b) => a.date.localeCompare(b.date));
}

export function byModel(records) {
  const map = {};
  for (const r of records) {
    const key = `${r.providerId}|${r.modelId}`;
    if (!map[key]) {
      const provider = getProvider(r.providerId);
      const model = getModel(r.providerId, r.modelId);
      map[key] = {
        providerId: r.providerId,
        providerName: provider?.name || r.providerId,
        modelId: r.modelId,
        modelName: model?.name || r.modelId,
        pricePerMToken: model?.pricePerMToken || 0,
        tokens: 0,
        cost: 0,
        count: 0,
      };
    }
    map[key].tokens += r.tokens;
    map[key].cost += r.cost;
    map[key].count += 1;
  }
  return Object.values(map).sort((a, b) => b.cost - a.cost);
}

export function topProvider(records) {
  const providerData = byProvider(records);
  if (providerData.length === 0) return null;
  const top = providerData[0];
  return getProvider(top.providerId);
}

export function topN(records, n = 10) {
  return byUser(records).slice(0, n);
}

export function favoriteProvider(userProviders) {
  let max = 0;
  let fav = null;
  for (const [id, tokens] of Object.entries(userProviders)) {
    if (tokens > max) {
      max = tokens;
      fav = id;
    }
  }
  return fav;
}

export function recentRecords(n = 10) {
  return allRecords.slice(-n).reverse();
}
