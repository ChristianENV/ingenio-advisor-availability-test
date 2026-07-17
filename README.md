# Advisor Availability

Responsive advisor directory built with Next.js. The UI shows presence, per-channel availability, search, and presence filters. Server-side data for evaluation comes from a committed read-only SQLite database and a thin BFF route; availability snapshots refresh on 30-second buckets.

The home page still renders **preview fixtures** for advisors and live status. Client fetching, TanStack Query, and polling will replace fixtures in a later phase.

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

Open [http://localhost:3000](http://localhost:3000) for the directory UI (fixtures).

## API

**`GET /api/advisors`** — advisor directory with deterministic availability for the current 30-second bucket.

- Runtime: Node.js (`better-sqlite3`)
- Response: JSON with `data` (12 advisors) and `meta` (`generatedAt`, `refreshIntervalMs: 30000`)
- Errors: stable public `error.code` / `error.message` (no stack traces)

Example (production server after `pnpm build && pnpm start`):

```bash
curl -s http://localhost:3000/api/advisors
```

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
