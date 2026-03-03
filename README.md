# AI Token Burn Dashboard

A multi-page analytics dashboard for tracking API token consumption and costs across AI providers.

## Stack

- **No build tools** — static HTML files served with `npx serve` on port 5173, no bundler or transpiler
- **Vanilla ES modules** — all JS uses native `import`/`export`, resolved via `<script type="importmap">` pointing to CDN URLs (esm.sh)
- **Semantic UI 2.5.0** — base UI framework (buttons, tables, dropdowns, feeds) loaded via CDN
- **Chart.js 4.4.7** + date-fns — line, bar, and doughnut charts for visualizing burn rates, provider share, and cost trends
- **Custom CSS design token system** — all styling driven by CSS custom properties (`--color-*`, `--spacing-*`, `--font-size-*`, etc.) defined in `src/styles/tokens/base.css`, with theme overrides in `dark.css` and `high-contrast.css`. Semantic UI is re-skinned to use these tokens via `semantic-overrides.css`

## Pages

- `index.html` — main dashboard with KPI cards, charts, activity feed
- `users.html` — user leaderboard
- `providers.html` — provider breakdown
- `settings.html` — live theme picker and token editor

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

No Tailwind, no Vite, no build step. Everything runs directly in the browser with modern ES module support.
