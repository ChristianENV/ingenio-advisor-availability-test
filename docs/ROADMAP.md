# Advisor Availability — Project Roadmap

Last updated: 2026-07-17

This document is the architectural and delivery source of truth for the Advisor Availability application. It describes what is complete today and what each upcoming phase must deliver.

## Project objective

The application:

- Displays a collection of advisors.
- Shows **Online** and **Offline** presence.
- Shows **Call** and **Chat** availability independently.
- Supports advisor search and presence filtering.
- Refreshes availability every 30 seconds once client integration is complete.
- Demonstrates maintainable frontend architecture, correct React hooks, Next.js knowledge, performance, accessibility, testing, and scalability.

## Current external constraint

The external Beeceptor endpoints supplied with the challenge currently return `404`. The architecture keeps an **`AdvisorGateway`** port so the external provider can be added later without rewriting presentation or application logic.

A small **read-only SQLite** database will provide deterministic local data for development and evaluation. The SQLite file will be committed with the project for reproducible evaluation. Runtime database writes are not required. Dynamic availability will be resolved through time-based snapshots rather than live telephony or chat backends.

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

| Phase | Status      | Branch                        | Deliverables (summary)                                                                                |
| ----- | ----------- | ----------------------------- | ----------------------------------------------------------------------------------------------------- |
| 0     | Complete    | —                             | Next.js scaffold, TypeScript, Tailwind, ESLint, pnpm, branches                                        |
| 1     | Complete    | `feature/advisor-ui`          | Responsive directory, 12 preview advisors, presence, search/filters, themes, states, a11y foundations |
| 1.5   | In progress | `chore/project-quality`       | Prettier, GitHub Actions, PR template, this roadmap                                                   |
| 2     | Planned     | `feature/advisor-core`        | Domain, use cases, gateway port, errors, mappers, unit tests                                          |
| 3     | Planned     | `feature/sqlite-bff`          | SQLite schema/seed, BFF routes, Zod, integration tests                                                |
| 4     | Planned     | `feature/advisor-integration` | TanStack Query, polling, ViewModel wiring, abort signals                                              |
| 5     | Planned     | —                             | WCAG review, automated a11y, unit/component/integration/e2e tests                                     |
| 6     | Planned     | `release/1.0.0`               | Performance, README, docs, release tag `v1.0.0`                                                       |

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

**Status:** In progress

**Branch:** `chore/project-quality`

- [ ] Prettier and format scripts
- [ ] GitHub Actions quality workflow
- [ ] Pull request template
- [ ] Project roadmap (`docs/ROADMAP.md`)

**Acceptance:** CI runs format, lint, typecheck, and build on pushes and pull requests to `develop` and `main`. Automated test execution in CI is planned for Phase 5.

### Phase 2 — Advisor core

**Status:** Planned

**Branch:** `feature/advisor-core`

- [ ] Advisor domain entities
- [ ] Presence and channel-availability rules
- [ ] Application use cases
- [ ] `AdvisorGateway` port
- [ ] Domain errors
- [ ] Pure mappers and selectors
- [ ] JSDoc on exported contracts
- [ ] Unit tests

**Acceptance:** Domain rules enforced in core layers; no React or HTTP imports in domain/application.

### Phase 3 — SQLite BFF

**Status:** Planned

**Branch:** `feature/sqlite-bff`

- [ ] SQLite schema
- [ ] Seed containing 12 advisors
- [ ] Availability snapshots
- [ ] Read-only SQLite gateway adapter
- [ ] `GET /api/advisors`
- [ ] `GET /api/advisors/:id/availability`
- [ ] HTTP validation and error mapping
- [ ] Integration tests

**Acceptance:** Routes return validated responses from committed SQLite; errors map to consistent HTTP statuses.

### Phase 4 — Client integration

**Status:** Planned

**Branch:** `feature/advisor-integration`

- [ ] TanStack Query provider
- [ ] Initial Server Component data where appropriate
- [ ] ViewModel integration replacing fixtures
- [ ] 30-second polling
- [ ] Search and presence filters on client data
- [ ] Previous-data retention on background refresh
- [ ] Refresh and error behavior
- [ ] `AbortSignal` propagation

**Acceptance:** UI reflects API data with polling; filters remain client-side on the loaded set unless product rules change.

### Phase 5 — Accessibility and testing

**Status:** Planned

- [ ] WCAG 2.2 AA review
- [ ] Keyboard-only navigation verification
- [ ] Focus management review
- [ ] Light / Dark contrast verification
- [ ] Live regions for dynamic updates
- [ ] Reduced motion verification
- [ ] axe automated checks in CI where practical
- [ ] Unit, component, integration, and polling tests (fake timers)
- [ ] One Playwright smoke flow
- [ ] Add `test` and `test:ci` scripts (`vitest` / `vitest run`)
- [ ] Add `pnpm test:ci` to the Quality Checks workflow

**Acceptance:** `test:ci` becomes a required gate in GitHub Actions; critical paths covered by automated tests.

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

Planned Route Handlers (exact DTO fields will be documented with implementation):

| Method | Path                             | Responsibility                                |
| ------ | -------------------------------- | --------------------------------------------- |
| GET    | `/api/advisors`                  | List advisors with display-oriented fields    |
| GET    | `/api/advisors/:id/availability` | Channel availability snapshot for one advisor |

Response shapes will be validated with Zod at the HTTP boundary. See future API documentation in the repository when Phase 3 lands.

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

Phase 5 will add `test` and `test:ci` scripts and extend the **Quality Checks** workflow to run `pnpm test:ci` as a required gate.

## Quality gates

Every pull request must pass:

- Prettier (`pnpm format:check`)
- ESLint (`pnpm lint`)
- TypeScript (`pnpm typecheck`)
- Production build (`pnpm build`)
- Tests (`pnpm test:ci`) — planned for Phase 5; not executed in CI until the test suite and workflow step exist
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
