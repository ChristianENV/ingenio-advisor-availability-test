# Advisor Availability — Project Roadmap

Last updated: 2026-07-17

This document is the architectural and delivery source of truth for the Advisor Availability challenge. Delivery phases through release hardening are complete; remaining items are optional improvements.

## Project objective

The application:

- Displays a collection of advisors.
- Shows **Online** and **Offline** presence.
- Shows **Call** and **Chat** availability independently.
- Supports advisor search and presence filtering.
- Refreshes availability every 30 seconds via TanStack Query polling on the BFF.
- Demonstrates maintainable frontend architecture, correct React hooks, Next.js knowledge, performance, accessibility, testing, and scalability.

## Current external constraint

The external Beeceptor endpoints supplied with the challenge returned `404` during development. A future **`AdvisorGateway`** (or similar HTTP port) can be added without rewriting presentation or application logic.

**Local evaluation** uses a committed **read-only SQLite** file (`data/advisors.sqlite`) plus a deterministic availability adapter. The application does not write availability or advisor rows at runtime; snapshots are derived from the clock and advisor identity per 30-second bucket.

## Technical decisions

| Concern         | Decision                                         |
| --------------- | ------------------------------------------------ |
| Framework       | Next.js App Router and TypeScript                |
| Styling         | Tailwind CSS and shadcn/ui                       |
| Server state    | TanStack Query                                   |
| Architecture    | Lightweight feature-based hexagonal architecture |
| Presentation    | View + functional ViewModel hooks                |
| API boundary    | Next.js Route Handlers as a thin BFF             |
| Data source     | Read-only SQLite                                 |
| Validation      | Zod at HTTP boundaries                           |
| Documentation   | JSDoc for exported and non-obvious functions     |
| Themes          | Light, Dark, and System                          |
| Branching       | Lightweight Git Flow                             |
| Accessibility   | Practical WCAG-oriented foundations              |
| Package manager | pnpm                                             |
| CI              | GitHub Actions                                   |

## Target architecture

Dependency direction:

```text
Presentation
    ↓
ViewModel
    ↓
Application use cases
    ↓
Domain ports
    ↓
Infrastructure adapters
```

Expected feature structure:

```text
src/features/advisors/
├── domain/
├── application/
├── contracts/
├── infrastructure/
└── presentation/
```

Domain and application layers must not depend on React, Next.js, TanStack Query, SQLite, or presentation components. Presentation receives display-ready data and owns local UI state only (search, filters, theme selection).

## Git Flow

| Branch      | Purpose                               |
| ----------- | ------------------------------------- |
| `main`      | Stable releases                       |
| `develop`   | Integrated features                   |
| `feature/*` | Product features                      |
| `chore/*`   | Repository and tooling changes        |
| `release/*` | Release stabilization                 |
| `hotfix/*`  | Production-only emergency corrections |

Features target `develop`. Releases merge to `main` and back to `develop`.

## Delivery phases

| Phase | Status   | Branch                              | Deliverables (summary)                                                                       |
| ----- | -------- | ----------------------------------- | -------------------------------------------------------------------------------------------- |
| 0     | Complete | —                                   | Next.js scaffold, TypeScript, Tailwind, ESLint, pnpm, branches                               |
| 1     | Complete | `feature/advisor-ui`                | Core UI: directory, presence, search/filters, themes, states, a11y foundations               |
| 1.5   | Complete | `chore/project-quality`             | Prettier, GitHub Actions, PR template, this roadmap                                          |
| 2     | Complete | `feature/advisor-data-foundation`   | Data foundation / BFF: domain, SQLite, seed, deterministic availability, `GET /api/advisors` |
| 2.1   | Complete | `test/advisor-data-foundation`      | Server testing: Vitest, schema/BFF integration, `pnpm test:ci` in Quality Checks             |
| 4     | Complete | `feature/advisor-query-integration` | Query integration: TanStack Query, prefetch/hydration, ViewModel, polling, fixture removal   |
| 6     | Complete | `release/1.0.0`                     | Release hardening: presentation pure tests, README, audits, delivery polish                  |
| —     | Optional | —                                   | Future improvements: RTL, axe, Playwright E2E, real Call/Chat                                |

### Phase 0 — Project baseline

**Status:** Complete

- [x] Next.js scaffold
- [x] TypeScript strict mode
- [x] Tailwind CSS
- [x] ESLint
- [x] pnpm lockfile
- [x] `main` and `develop` branches

### Phase 1 — Core UI

**Status:** Complete

**Branch:** `feature/advisor-ui` (merged to `develop`)

- [x] Responsive advisor directory
- [x] Online / Offline presence
- [x] Search and presence filters
- [x] Light / Dark / System themes
- [x] Loading, error, empty, no-results, and refresh UI states
- [x] Accessibility foundations

### Phase 1.5 — Project quality tooling

**Status:** Complete

**Branch:** `chore/project-quality` (merged to `main`)

- [x] Prettier and format scripts
- [x] GitHub Actions quality workflow
- [x] Pull request template
- [x] Project roadmap (`docs/ROADMAP.md`)

### Phase 2 — Data foundation / BFF

**Status:** Complete

**Branch:** `feature/advisor-data-foundation` (merged to `develop`)

- [x] Advisor domain entities and value objects (integer cents, channel support)
- [x] Availability snapshot invariants (offline → both channels unavailable)
- [x] Application ports and `createGetAdvisorDirectory` use case
- [x] Read-only SQLite repository and committed `data/advisors.sqlite`
- [x] Seed script from `data/advisors.seed.json`
- [x] Deterministic 30-second bucket availability
- [x] `GET /api/advisors` with Zod response validation

### Phase 2.1 — Server testing

**Status:** Complete

**Branch:** `test/advisor-data-foundation` (merged to `develop`)

- [x] Vitest and `test` / `test:ci` scripts
- [x] Domain, application, provider, schema, SQLite, and BFF tests
- [x] Quality Checks workflow runs `pnpm test:ci` (coverage informational)

### Phase 4 — Query integration

**Status:** Complete

**Branch:** `feature/advisor-query-integration` (merged to `develop`)

- [x] TanStack Query provider and per-request server `QueryClient`
- [x] Server Component prefetch and `HydrationBoundary`
- [x] ViewModel integration replacing runtime fixtures
- [x] 30-second polling, abort signals, network UI states

**Non-goal:** Real call or chat connectivity — action buttons remain presentation boundaries only.

### Phase 6 — Release hardening

**Status:** Complete

**Branch:** `release/1.0.0`

- [x] Pure presentation tests (rate formatting, initials, mapper, filters)
- [x] Image / performance audit (`next/image`, sizes, no `images.unoptimized`)
- [x] Manual accessibility and responsive review
- [x] Final README for evaluators
- [x] Roadmap updated to delivery-complete state

### Future improvements — Optional

Not blockers for challenge delivery:

- [ ] React component tests (Testing Library)
- [ ] Automated accessibility audit (axe) in CI
- [ ] Playwright E2E smoke coverage
- [ ] Real communication integration for Call/Chat

## Domain rules

- Presence uses **`ONLINE`** and **`OFFLINE`** in the domain; UI copy uses Online / Offline.
- **`active` / `inactive`** is reserved for administrative record state, not presence.
- An **Offline** advisor cannot accept Call or Chat.
- An **Online** advisor may support Call, Chat, both, or be temporarily busy on a channel.
- Rates are stored in **integer cents** in the domain; UI receives formatted labels.
- UI components receive **display-ready** labels and flags.
- The View must not parse DTOs or derive domain invariants.

## API plan

| Method | Path            | Status  | Responsibility                                                                  |
| ------ | --------------- | ------- | ------------------------------------------------------------------------------- |
| GET    | `/api/advisors` | Shipped | Full directory: identity, rate in cents, presence, call/chat availability, meta |

Public response shape (validated with Zod before send):

- `data[]`: `id`, `name`, `avatarUrl`, `ratePerMinuteCents`, `presence`, `channels.call`, `channels.chat`
- `meta`: `generatedAt` (ISO), `refreshIntervalMs` (`30000`)

Stable error body: `{ error: { code, message } }` (e.g. `ADVISOR_DIRECTORY_UNAVAILABLE` on unexpected failures).

| Method | Path                             | Status   | Responsibility                                                  |
| ------ | -------------------------------- | -------- | --------------------------------------------------------------- |
| GET    | `/api/advisors/:id/availability` | Deferred | Single-advisor snapshot if a slimmer client API is needed later |

## Testing strategy

| Layer                     | Focus                                 | Status   |
| ------------------------- | ------------------------------------- | -------- |
| Domain                    | Entities, rules, selectors            | Covered  |
| Application / BFF         | Use cases, Zod, SQLite, route handler | Covered  |
| Presentation pure helpers | Formatters, mapper, directory filters | Covered  |
| Components / hooks        | RTL and ViewModel behavior            | Optional |
| E2E                       | Playwright smoke flow                 | Optional |

Coverage from `pnpm test:ci` is informational (no enforced threshold).

## Quality gates

Every pull request must pass:

- Prettier (`pnpm format:check`)
- ESLint (`pnpm lint`)
- TypeScript (`pnpm typecheck`)
- Tests (`pnpm test:ci`) — informational coverage; no enforced threshold
- Production build (`pnpm build`)

## Performance principles

- Keep Client Components narrow.
- Avoid duplicated server state.
- Avoid fetching with `useEffect` for server data; use TanStack Query.
- Forward cancellation signals to fetches.
- Preserve previous successful availability during background failures.
- Avoid unnecessary global state.
- Avoid speculative virtualization for the current 12-item dataset.
- Serve advisor portraits through `next/image` with explicit dimensions.

## Non-goals

- Real telephony or chat sessions
- Authentication or authorization
- Admin dashboard or advisor editing
- Payments or billing
- WebSockets for availability
- Multi-tenant behavior

## Risks and mitigations

| Risk                               | Mitigation                                                      |
| ---------------------------------- | --------------------------------------------------------------- |
| External API unavailable           | Gateway abstraction and SQLite adapter                          |
| Serverless filesystem is read-only | Read-only committed SQLite database                             |
| Availability polling failures      | Retain previous successful state                                |
| Theme hydration mismatch           | next-themes with class strategy; stable SSR labels where needed |
| Growing advisor count              | Revisit client filtering and polling when scale requires it     |

## Definition of done

- [x] Challenge requirements implemented end-to-end
- [x] 30-second availability refresh in integrated build
- [x] Responsive UI at mobile and desktop widths
- [x] Light, Dark, and System themes
- [x] Search and presence filters
- [x] Error, empty, and no-results states
- [x] Automated tests for critical server and pure presentation paths
- [x] Accessibility foundations for release scope (manual review)
- [x] CI green on `develop`
- [x] Documentation complete for setup and architecture
- [x] Reproducible local execution from README
- [x] Implementation time recorded per challenge instructions
- [ ] Release tag `v1.0.0` on `main` (after merge of `release/1.0.0`)
