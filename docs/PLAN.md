# Implementation plan

Each phase ends lint-clean, tested, and committed.

## Phase 0: Foundations
- [x] Shared types lib (`libs/shared/models`): `Property`, `PropertyImage`, `PropertyType`, `PropertySearchQuery`, `Paginated<T>`.
- [x] Drizzle schema: `properties` (name, address, city, state, zip, lat/lng, type, price, cap rate, NOI, building sqft, lot acres, year built, units, status, description, listed_at) and `property_images` (property_id, url, sort_order). Indexes on type, price, state, listed_at.
- [x] Generate migration, deterministic seed script (`npm run db:seed`), add to `start.mjs`.

## Phase 1: API
- [x] `PropertiesModule`: `GET /api/properties` (search) and `GET /api/properties/:id` (detail with images, 404 when missing).
- [ ] Query validation: whitelisted sort fields and direction, page/pageSize bounds, price range, types, state/city text.
- [ ] Unit tests for the query builder.

## Phase 2: Search page (Tasks 1 and 3)
- [x] `PropertiesApiService` + `signalStore` for search state.
- [ ] Sync search state with URL query params (Task 3).
- [x] Property card component (thumbnail, name, address, price, type), links to `/properties/:id`.
- [ ] Filter bar (type multi-select, price min/max, location), sort select, `mat-paginator`.
- [x] Loading skeleton, empty and error states.

## Phase 3: Detail page (Task 2)
- [ ] Route `/properties/:id` with component input binding.
- [ ] Sections: header and price, image gallery, description, location, financials, specs.
- [ ] Not-found and error states.

## Phase 4: Chat bot (Task 4)
- [ ] `ChatModule`: `POST /api/properties/:id/chat` taking the message history, streams Claude's reply (SSE). System prompt built from the property record; answers only about this listing and says when data is missing.
- [ ] Graceful error when `ANTHROPIC_API_KEY` is absent.
- [ ] Chat widget (floating panel) on the detail page, streaming render, suggested questions.

## Phase 5: Polish
- [ ] Playwright e2e: search, filter, open detail, chat panel opens.
- [ ] README section: setup, env vars, decisions, AI workflow notes.
