# Advisor Availability — Project Roadmap

Last updated: 2026-07-17

This document is the architectural and delivery source of truth for the Advisor Availability application. It describes what is complete today and what each upcoming phase must deliver.

## Project objective

The application:

- Displays a collection of advisors.
- Shows **Online** and **Offline** presence.
- Shows **Call** and **Chat** availability independently.
- Supports advisor search and presence filtering.
- Refreshes availability every 30 seconds via TanStack Query polling on the BFF.
- Demonstrates maintainable frontend architecture, correct React hooks, Next.js knowledge, performance, accessibility, testing, and scalability.

## Current external constraint

The external Beeceptor endpoints supplied with the challenge currently return `404`. A future **`AdvisorGateway`** (or similar HTTP port) can be added without rewriting presentation or application logic.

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
| Accessibility   | WCAG 2.2 AA target                               |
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

| Phase | Status   | Branch                              | Deliverables (summary)                                                                                |
| ----- | -------- | ----------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 0     | Complete | —                                   | Next.js scaffold, TypeScript, Tailwind, ESLint, pnpm, branches                                        |
| 1     | Complete | `feature/advisor-ui`                | Responsive directory, 12 preview advisors, presence, search/filters, themes, states, a11y foundations |
| 1.5   | Complete | `chore/project-quality`             | Prettier, GitHub Actions, PR template, this roadmap                                                   |
| 2     | Complete | `feature/advisor-data-foundation`   | Domain, use cases, read-only SQLite, seed, deterministic availability, `GET /api/advisors`, Zod BFF   |
| 2.1   | Complete | `test/advisor-data-foundation`      | Vitest server tests, schema/BFF integration, `pnpm test:ci` in Quality Checks                         |
| 4     | Complete | `feature/advisor-query-integration` | TanStack Query, server prefetch/hydration, ViewModel, polling, fixture removal, network UI states     |
| 5     | **Next** | —                                   | WCAG review, automated a11y, React component tests, Playwright E2E                                    |
| 6     | Planned  | `release/1.0.0`                     | Performance, README polish, release tag `v1.0.0`                                                      |

### Phase 0 — Project baseline

**Status:** Complete

- [x] Next.js scaffold
- [x] TypeScript strict mode
- [x] Tailwind CSS
- [x] ESLint
- [x] pnpm lockfile
- [x] `main` and `develop` branches

**Acceptance:** Clean install, lint, typecheck, and production build on a fresh clone.

### Phase 1 — Advisor presentation

**Status:** Complete

**Branch:** `feature/advisor-ui` (merged to `develop`)

- [x] Responsive advisor directory
- [x] 12 preview advisors
- [x] Online / Offline presence
- [x] Search and presence filters
- [x] Light / Dark / System themes
- [x] Loading, error, empty, no-results, and refresh UI states
- [x] Accessibility foundations

**Acceptance:** Directory renders from fixtures; filters and themes work without API or database.

### Phase 1.5 — Project quality tooling

**Status:** Complete

**Branch:** `chore/project-quality` (merged to `main`)

- [x] Prettier and format scripts
- [x] GitHub Actions quality workflow
- [x] Pull request template
- [x] Project roadmap (`docs/ROADMAP.md`)

**Acceptance:** CI runs format, lint, typecheck, tests, and build on pushes and pull requests to `develop` and `main`.

### Phase 2 — Advisor data foundation

**Status:** Complete

**Branch:** `feature/advisor-data-foundation` (targets `develop`)

- [x] Advisor domain entities and value objects (integer cents, channel support)
- [x] Availability snapshot invariants (offline → both channels unavailable)
- [x] Application ports (`AdvisorRepository`, `AvailabilityProvider`, `Clock`)
- [x] `createGetAdvisorDirectory` use case and directory DTO
- [x] Read-only SQLite repository and committed `data/advisors.sqlite`
- [x] Seed script (`pnpm db:seed`) from `data/advisors.seed.json` (12 advisors aligned with UI roster)
- [x] Deterministic 30-second bucket availability (no `Math.random`, no DB writes)
- [x] Server composition root and `GET /api/advisors` with Zod response validation
- [x] JSDoc on factories, ports, use case, repository, and deterministic provider

**Acceptance:** `GET /api/advisors` returns validated JSON from read-only SQLite; domain and application stay free of React, Next.js, Zod, and SQLite imports. Presentation still uses fixtures.

### Phase 2.1 — Server testing foundation

**Status:** Complete

**Branch:** `test/advisor-data-foundation` (targets `develop`)

- [x] Vitest and `test` / `test:ci` scripts
- [x] Domain unit tests (entities, money, availability invariants)
- [x] Application use case tests with port fakes
- [x] Deterministic availability provider tests (fixed instants, no fake timers)
- [x] Zod schema tests for the public BFF contract
- [x] SQLite read-only integration tests against committed `data/advisors.sqlite`
- [x] Route Handler integration test for `GET /api/advisors`
- [x] Quality Checks workflow runs `pnpm test:ci` (coverage is reported; no global threshold)

**Acceptance:** Server-side domain, application, infrastructure, and BFF paths covered; CI runs the real suite without flaking on 30-second buckets.

**Deferred from original Phase 3 plan:** `GET /api/advisors/:id/availability` — not required while the directory endpoint returns full channel state per advisor.

### Phase 4 — Client integration

**Status:** Complete

**Branch:** `feature/advisor-query-integration`

- [x] TanStack Query provider and per-request server `QueryClient`
- [x] Server Component prefetch and `HydrationBoundary` hydration
- [x] Shared Zod contract and query key between server and client
- [x] ViewModel integration replacing runtime fixtures
- [x] 30-second polling from `meta.refreshIntervalMs`
- [x] Search and presence filters on client data
- [x] Previous-data retention on background refresh and refetch errors
- [x] Initial, refresh, background-error, empty, and no-results UI states
- [x] `AbortSignal` propagation on client fetch

**Acceptance:** UI reflects API/SQLite-backed data with polling; filters remain client-side on the loaded set.

**Non-goal:** Real call or chat connectivity — action buttons remain presentation boundaries only.

### Phase 5 — Accessibility and broader testing

**Status:** Next

- [ ] WCAG 2.2 AA review
- [ ] Keyboard-only navigation verification
- [ ] Focus management review
- [ ] Light / Dark contrast verification
- [ ] Live regions for dynamic updates
- [ ] Reduced motion verification
- [ ] axe automated checks in CI where practical
- [ ] React component tests (React Testing Library)
- [ ] Client polling and ViewModel tests (fake timers)
- [ ] One Playwright smoke flow

**Acceptance:** Component and E2E coverage for critical UI paths; accessibility evidence for release scope. Server tests remain the existing `pnpm test:ci` gate.

### Phase 6 — Performance and release

**Status:** Planned

- [ ] Optimize advisor images
- [ ] Review client-component boundaries
- [ ] Check bundle composition
- [ ] Lighthouse review
- [ ] Complete README and local setup
- [ ] Architecture summary and API documentation
- [ ] Record implementation time requested by the challenge
- [ ] Create `release/1.0.0`, merge to `main`, tag `v1.0.0`

**Acceptance:** Tagged release builds from `main` with documented setup and quality evidence.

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

| Layer               | Focus                                              |
| ------------------- | -------------------------------------------------- |
| Domain              | Unit tests for entities, rules, and selectors      |
| Mappers / schemas   | Unit tests for DTO ↔ domain mapping and Zod        |
| ViewModel / filters | Pure function and hook behavior tests              |
| Components          | Behavior and accessibility-focused component tests |
| Route Handlers      | Integration tests against SQLite                   |
| Client              | Polling, refetch failure, and stale-data retention |
| E2E                 | One Playwright smoke flow for directory happy path |

Server-side layers (domain through BFF) are covered by Vitest in Phase 2.1. Phase 5 adds presentation, client polling, E2E, and accessibility automation.

## Quality gates

Every pull request must pass:

- Prettier (`pnpm format:check`)
- ESLint (`pnpm lint`)
- TypeScript (`pnpm typecheck`)
- Tests (`pnpm test:ci`) — server suite with informational coverage; no enforced threshold
- Production build (`pnpm build`)
- Accessibility review when UI behavior changes

## Performance principles

- Keep Client Components narrow.
- Avoid duplicated server state.
- Avoid fetching with `useEffect` for server data; use TanStack Query.
- Forward cancellation signals to fetches.
- Preserve previous successful availability during background failures.
- Avoid unnecessary global state.
- Avoid speculative virtualization for the current 12-item dataset.
- Optimize local advisor images before release.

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
| Accessibility regressions          | Manual and automated accessibility gates                        |
| Growing advisor count              | Revisit client filtering and polling when scale requires it     |

## Definition of done

- [ ] Challenge requirements implemented end-to-end
- [ ] 30-second availability refresh in integrated build
- [ ] Responsive UI at mobile and desktop widths
- [ ] Light, Dark, and System themes
- [ ] Search and presence filters
- [ ] Error, empty, and no-results states
- [ ] Automated tests for critical paths
- [ ] Accessibility target met for release scope
- [ ] CI green on `develop` and release branches
- [ ] Documentation complete for setup and architecture
- [ ] Reproducible local execution from README
- [ ] Implementation time recorded per challenge instructions
- [ ] Release tag `v1.0.0` on `main`
