# Crexi full-stack interview: property search

Nx monorepo. Tasks are in `README.md` (search page, detail page, sort/filter/paginate, AI chat bot). The working plan is `docs/PLAN.md`; tick items off there as they land.

## Stack

- `apps/web`: Angular 21, standalone, **zoneless**, SSR + hydration, Angular Material + Tailwind 4, selector prefix `crx`. Tests: Vitest.
- `apps/api`: NestJS 11, global prefix `/api`, port 3000. Built with webpack (`nx serve api`).
- DB: Drizzle ORM on SQLite (`apps/api/sqlite.db`, gitignored). Schema in `apps/api/src/db/schema.ts`, injected via the global `DATABASE` token.
- `apps/e2e`: Playwright.
- Requires Node 24 and npm 11.

## Decisions (agreed 2026-12-08)

- **Chat bot**: Claude API via the Anthropic SDK, called only from NestJS. Key in `ANTHROPIC_API_KEY` (`.env`, never committed). The property record is injected as context; replies stream to the widget.
- **Seed data**: deterministic generated TypeScript seed (`npm run db:seed`), a few hundred properties so pagination is meaningful. Wired into `start.mjs`.
- **Frontend state**: `@ngrx/signals` `signalStore`. Search filters, sort and page are mirrored in URL query params.
- **Git**: `main` is protected on GitHub (PR required, admins included, no force-push). Work on a feature branch, one commit per feature slice, and merge through a pull request. A project hook blocks Claude from pushing to `main`. Never commit secrets (`.env`).

## Conventions

- Lint is strict: 4-space indent, single quotes, semicolons, `padded-blocks`, ESLint `max-len` 120 (Prettier is 150, lint wins). Match existing files (web code pads block bodies with blank lines). Run `npm run lint:web` and fix before committing.
- Angular: signals and `input()`/`output()`, `@if`/`@for` control flow (enforced), self-closing tags, `OnPush`-friendly code (zoneless).
- Shared DTOs/types between API and web live in one place (an Nx lib), not duplicated.
- API validates query params (sort field whitelist, page size cap) and returns `{ items, total, page, pageSize }`.
- Handle errors explicitly: loading, empty and error states in every page.
