# Advisor Availability Challenge

A responsive advisor directory that refreshes presence and Call/Chat availability automatically. Clients can search by name, filter by Online/Offline, and switch Light, Dark, or System themes.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- TanStack Query
- Zod
- SQLite / `better-sqlite3`
- Vitest
- GitHub Actions

## Requirements

- **Node.js** 22.x (see `.nvmrc`)
- **pnpm** 9.x (see `packageManager` in `package.json`)

## Getting started

```bash
pnpm install --frozen-lockfile
pnpm db:seed
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

`pnpm db:seed` loads `data/advisors.seed.json` into `data/advisors.sqlite`. The SQLite file is committed so a fresh clone can run without mutating the database at runtime.

## Scripts

| Script              | Purpose                                     |
| ------------------- | ------------------------------------------- |
| `pnpm dev`          | Development server                          |
| `pnpm build`        | Production build                            |
| `pnpm start`        | Serve the production build                  |
| `pnpm lint`         | ESLint                                      |
| `pnpm typecheck`    | TypeScript (`tsc --noEmit`)                 |
| `pnpm format:check` | Prettier check                              |
| `pnpm test`         | Vitest watch mode                           |
| `pnpm test:ci`      | Vitest once with informational V8 coverage  |
| `pnpm db:seed`      | Rebuild SQLite from the committed seed JSON |

## Architecture

Feature code lives under `src/features/advisors/`:

| Layer            | Responsibility                                              |
| ---------------- | ----------------------------------------------------------- |
| `domain`         | Entities, value objects, availability invariants            |
| `application`    | Ports, use cases, DTOs, refresh interval constant           |
| `contracts`      | Shared Zod schemas for the BFF and client HTTP boundary     |
| `infrastructure` | SQLite, deterministic availability, BFF client, composition |
| `presentation`   | Views, ViewModels, mappers, query options                   |

Presentation follows **View + ViewModel**: hooks compose TanStack Query and local UI state; views receive display-ready props only.

Thin BFF: `GET /api/advisors` is a Next.js Route Handler.

### Data flow

```text
SQLite → Repository → Use case → BFF / Server prefetch
  → TanStack Query → ViewModel → View
```

1. The Server Component calls `connection()`, prefetches from SQLite, and dehydrates the cache.
2. `HydrationBoundary` restores the same query key on the client.
3. TanStack Query polls every 30 seconds from `meta.refreshIntervalMs`.
4. Search and presence filters stay local to the loaded roster.

## API

**`GET /api/advisors`**

- Runtime: Node.js (`better-sqlite3`, read-only)
- Success: `{ data: Advisor[], meta: { generatedAt, refreshIntervalMs } }`
- Each advisor: `id`, `name`, `avatarUrl`, `ratePerMinuteCents`, `presence`, `channels.call`, `channels.chat`
- Errors: `{ error: { code, message } }` (no stack traces)
- Cache: `Cache-Control: no-store`

```bash
curl -s http://localhost:3000/api/advisors
```

## Data and refresh strategy

- **12 advisors** seeded from `data/advisors.seed.json`
- **Read-only SQLite** at runtime (no availability writes)
- **Deterministic availability** from advisor id + 30-second clock buckets (no `Math.random`)
- **TanStack Query polling** every 30 seconds; refetch on focus when stale and on reconnect
- **SSR prefetch** avoids an initial loading flash and a duplicate immediate client request when hydration succeeds

## Testing

- **70 unit/integration tests** covering domain, application, contracts, infrastructure, BFF, and pure presentation helpers (formatters, mapper, filters)
- Coverage from `pnpm test:ci` is **informational** (no enforced threshold; `coverage/` is gitignored)
- CI Quality Checks run format, lint, typecheck, `test:ci`, and build on `main` and `develop`

## Accessibility

- Keyboard navigation with visible focus rings
- Search labeled; presence filters use `aria-pressed`
- Loading / error / status regions with appropriate roles
- Online/Offline and Call/Chat communicated with text, not color alone
- `prefers-reduced-motion` disables decorative animation
- Layout usable from **320 px** upward

This is a practical accessibility foundation for the challenge scope, not a formal WCAG 2.2 AA certification.

## Decisions and trade-offs

- External Beeceptor endpoints returned `404` during development, so a committed SQLite source was used for reproducible evaluation.
- Temporary availability is derived in memory; the database is never written for presence.
- Search and filters are client-side because the roster is only 12 advisors.
- Server prefetch + hydration removes the initial loading flash and avoids a duplicate fetch right after load.
- Polling every 30 seconds matches the challenge requirement; WebSockets were unnecessary for this dataset and cadence.
- Real Call/Chat sessions are out of scope. Call and chat actions provide an accessible local UI simulation; no external communication service or billing is performed.

## Time spent

Approximate time spent: 5 hours

## Future improvements

- React component tests (Testing Library)
- Automated accessibility audit in CI
- Playwright E2E smoke coverage
- Real communication integration for Call/Chat

See `docs/ROADMAP.md` for delivery history and optional follow-ups.
