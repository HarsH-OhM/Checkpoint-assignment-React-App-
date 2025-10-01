# Crypto Dashboard — Frontend Home Assignment

## What this is
A small React + Tailwind dashboard that fetches coin market data from the CoinGecko public API and displays it in a searchable, filterable, and sortable table. Includes a dark/light theme toggle, loading states, error handling, and a basic unit test.

## Quick setup
1. `git clone <repo-url>`
2. `cd crypto-dashboard`
3. `npm install` (or `yarn`)
4. `npm run dev` — open `http://localhost:5173` (Vite default)
5. `npm test` — run tests

> This project uses the public CoinGecko API (no API key). If rate-limited while testing, reduce `per_page` in `useCoins`.

## Tech choices & trade-offs
- **CoinGecko API**: public and reliable for quick demo; no auth simplifies setup.
- **React (Vite)**: fast dev server and modern build for small apps.
- **Tailwind CSS**: rapid, consistent styling without custom CSS-heavy infra.
- **Testing**: Jest + React Testing Library (one unit test included). For a larger project I would adopt Vitest for better Vite integration.
- **State**: local component state + custom hook `useCoins` — adequate for demo. For larger app, use React Query or SWR for caching and server-state management.

### Simplifications made for the exercise
- No pagination UI (only fetches first page). Add pagination/infinite-scroll for production.
- Minimal responsive adjustments — table wraps on small screens.
- Single file components for clarity; in production split into smaller modules per feature.

## Where AI helped
- I used ChatGPT to:
  - Sketch the initial component structure and file tree.
  - Draft the README and test example.
- **How I validated AI output**:
  - Verified all code compiles locally in a Vite environment.
  - Ran the test suite and manually exercised the UI (search, filter, sort).
  - Ensured no secrets or insecure patterns were introduced.

## How to scale this project (3–5 frontend developers)
**Architecture & code organization**
- Keep `src/` subdivided by feature (e.g., `features/coins/`), each with `components`, `hooks`, `tests`, and `styles`.
- Introduce **React Query** for caching server state and background refresh.
- Introduce a small shared UI library (Button, Input, Table, Card) and shared `design-system` folder.
- Use TypeScript for better DX and fewer runtime bugs.

**Quality & reliability**
- Add E2E tests (Cypress or Playwright) for key user flows.
- Monitoring: Sentry for runtime errors and telemetry.

## Notes & next steps
- Add pagination / infinite-scroll.
- Add a chart per coin (sparklines) using a lightweight chart lib.
- Add user preferences settings page (theme, default sort, currency).

---
