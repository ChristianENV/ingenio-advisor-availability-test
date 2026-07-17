# Advisor Availability

Responsive advisor directory built with Next.js. The UI shows presence, per-channel availability, search, and presence filters. Server-side data comes from a committed read-only SQLite database and a thin BFF route; availability snapshots refresh on 30-second buckets.

The home page loads advisor data through **TanStack Query**: the Server Component prefetches from SQLite, hydrates the client cache via `HydrationBoundary`, and the browser polls **`GET /api/advisors`** every 30 seconds when data is stale. Preview fixtures are no longer used at runtime.

## Requirements

- **Node.js** 22.x (see `.nvmrc`)
- **pnpm** 9.x (see `packageManager` in `package.json`)

## Setup

```bash
pnpm install
pnpm db:seed
```

`pnpm db:seed` loads `data/advisors.seed.json` into `data/advisors.sqlite`. The SQLite file is versioned so a fresh clone can run the API without mutating the database at runtime.

## Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) for the live advisor directory.

## API

**`GET /api/advisors`** — advisor directory with deterministic availability for the current 30-second bucket.

- Runtime: Node.js (`better-sqlite3`)
- Response: JSON with `data` (12 advisors) and `meta` (`generatedAt`, `refreshIntervalMs: 30000`)
- Errors: stable public `error.code` / `error.message` (no stack traces)

Example (production server after `pnpm build && pnpm start`):

```bash
curl -s http://localhost:3000/api/advisors
```

## Client data flow

1. **Prefetch (server):** `page.tsx` calls `connection()`, prefetches the directory query from SQLite, and dehydrates the cache.
2. **Hydration (client):** `HydrationBoundary` restores the same query key so the first paint does not show a loading flash when prefetch succeeds.
3. **Polling (client):** TanStack Query refetches on the interval from `meta.refreshIntervalMs` (30 seconds), on window focus when stale, and on reconnect — with `AbortSignal` passed through to `fetch`.
4. **Presentation:** A ViewModel maps BFF items to display-ready cards; search and presence filters stay local to the loaded roster.

## Quality commands

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm test:ci
pnpm build
```

`pnpm test` runs Vitest in watch mode for server-side modules (domain, application, infrastructure, BFF).

`pnpm test:ci` runs the suite once with V8 coverage (`coverage/` is gitignored; reports are informational with no enforced threshold).

CI runs format, lint, typecheck, `test:ci`, and build on pushes and pull requests to `main` and `develop`.

## Architecture

Feature layout: `src/features/advisors/` (`domain`, `application`, `infrastructure`, `presentation`). See `docs/ROADMAP.md` for phases and conventions.
