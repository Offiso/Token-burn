export const providers = [
  {
    id: 'openai',
    name: 'OpenAI',
    color: '#10a37f',
    models: [
      { id: 'gpt-4o', name: 'GPT-4o', pricePerMToken: 5.0 },
      { id: 'gpt-4o-mini', name: 'GPT-4o Mini', pricePerMToken: 0.15 },
    ],
    popularityWeight: 0.30,
  },
  {
    id: 'claude',
    name: 'Claude',
    color: '#d97706',
    models: [
      { id: 'claude-opus-4', name: 'Claude Opus 4', pricePerMToken: 15.0 },
      { id: 'claude-sonnet-4', name: 'Claude Sonnet 4', pricePerMToken: 3.0 },
    ],
    popularityWeight: 0.25,
  },
  {
    id: 'vercel',
    name: 'Vercel AI',
    color: '#000000',
    models: [
      { id: 'v0-chat', name: 'v0 Chat', pricePerMToken: 2.0 },
    ],
    popularityWeight: 0.10,
  },
  {
    id: 'gemini',
    name: 'Gemini',
    color: '#4285f4',
    models: [
      { id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro', pricePerMToken: 3.5 },
      { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', pricePerMToken: 0.075 },
    ],
    popularityWeight: 0.18,
  },
  {
    id: 'cohere',
    name: 'Cohere',
    color: '#39594d',
    models: [
      { id: 'command-r-plus', name: 'Command R+', pricePerMToken: 3.0 },
      { id: 'command-r', name: 'Command R', pricePerMToken: 0.5 },
    ],
    popularityWeight: 0.08,
  },
  {
    id: 'mistral',
    name: 'Mistral',
    color: '#f24822',
    models: [
      { id: 'mistral-large', name: 'Mistral Large', pricePerMToken: 4.0 },
      { id: 'mistral-small', name: 'Mistral Small', pricePerMToken: 0.2 },
    ],
    popularityWeight: 0.09,
  },
];

export function getProvider(id) {
  return providers.find((p) => p.id === id);
}

export function getModel(providerId, modelId) {
  const provider = getProvider(providerId);
  return provider?.models.find((m) => m.id === modelId);
}

export function getProviderColor(id) {
  return getProvider(id)?.color || '#888888';
}
