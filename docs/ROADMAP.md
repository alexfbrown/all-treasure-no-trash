# All Treasure, No Trash: development and learning roadmap

Progress checkpoint updated December 7, 2026.

## Purpose and teaching agreement

Build a portfolio-ready, single-store storefront for new and preowned games,
electronics, and tech gadgets. React/Next.js frontend learning remains the first
priority. Add hands-on Python and introductory AI engineering through a bounded
product-recommendation feature, then return to substantial Django backend work.

This is a pair-programming learning project. The learner writes the first attempt
for most features. Teach concepts and decisions, give hints before full solutions,
review actual files, and debug together. Implement directly when explicitly asked.
Avoid scaffolding features ahead of understanding. Use connected feature exercises
to increase pace and practice explaining decisions for interviews.

Build on strong JavaScript, SQL, Git, and Angular/NgRx experience. Spend additional
teaching time on modern React and Python.

## Stack and architecture

- Next.js App Router, React, TypeScript, Tailwind CSS.
- Redux Toolkit and React Redux for appropriate shared client state.
- Next.js server fetching and client query caching where justified.
- A small Python/FastAPI recommendation endpoint for the staged AI feature.
- Django, Django REST Framework, and PostgreSQL for the full commerce backend.
- GitHub for version control, cross-device work, portfolio visibility, and CI.
- Test-mode payments, Python background workers, and deployment infrastructure;
  specific providers and queue tools remain to be selected.

Distinguish products from sellable inventory units. Units can have different
conditions, prices, included accessories, and availability. Checkout, pricing
authority, reservations, and inventory business rules belong in Python.

Use one authoritative catalog source shared through a clear API/data contract;
do not maintain independently edited TypeScript and Python catalog copies.
The initial source can be a fixture; PostgreSQL will become authoritative later.
Decide whether to retain FastAPI or integrate recommendation logic into Django
when introducing the commerce backend. Do not duplicate business-rule ownership.

## Verified current progress

- Development setup, Python virtual environment, GitHub repository, setup README.
- Basic Python validation with functions, exceptions, and try/except/else.
- Shared Next.js layout/navigation and metadata.
- Responsive catalog with 14 products and 20 inventory units. A custom hook uses
  `useReducer` for search, category, and condition. Reset returns focus to search.
- Clickable cards link to `/products/[slug]`. Detail pages show available units
  with prices, condition notes, and accessories, plus a sold-out state.
- Prettier, Black editor integration, ESLint, and component generation tooling.

The December 7 review estimated 35–40% of the React/Next.js curriculum covered
and roughly one-quarter of the January demo scope complete. Sorting, the Redux
cart, recommendation service, evaluation, repeatable tests, CI, and deployment
are still ahead.

## January 1, 2027 portfolio demo

Availability: 30-40 hours/week through the deadline, replacing the original
eight-hour weekly assumption for this sprint. Plan approximately 110-145 hours
of learning and implementation, plus whatever contingency the schedule permits.
These are estimates, not guaranteed completion dates.

The target demo includes:

- Responsive branded storefront, navigation, and product detail pages.
- Search, category filtering, and sorting against meaningful catalog data.
- Specific-unit Redux cart with add/remove behavior and totals.
- "Help me choose" form and Python baseline/AI recommendation modes.
- Accessible controls, loading, empty, validation, and service-error states.
- Repeatable recommendation evaluation, meaningful tests, CI checks.
- Deployed demo, setup/architecture notes, limitations, and a short walkthrough.

A checkout preview must be clearly labeled. Real orders, authentication,
test-payment integration, transactional reservations, and background-job
infrastructure are deferred from this deadline, not removed from the final app.

| Dates     | Focus                                                                      | Estimated hours |
| --------- | -------------------------------------------------------------------------- | --------------- |
| Dec 2-8   | Catalog modeling, useful fixtures, filtering, detail routes, responsive UI | 25-35           |
| Dec 9-15  | Redux cart, recommendation form, FastAPI, working baseline                 | 30-35           |
| Dec 16-22 | AI ranking, validation, fallbacks, asynchronous UI                         | 30-40           |
| Dec 23-31 | Evaluation, tests, CI, deployment, accessibility, documentation, rehearsal | 25-35           |

December 15 checkpoint: a shopper can submit the form and receive useful
recommendations without AI. If behind, trim visual polish and cart extras before
compromising recommendation correctness. Start verification during each feature,
not only during the final week.

## Help me choose: staged implementation

1. Review catalog types, sample data, ProductCard, ProductCatalog, and the route.
   Expand catalog facts and eligible inventory-unit prices/availability first.
2. Build a React form with shopper preferences, an explicit budget, and optional
   category. Reuse product cards and display explanations separately.
3. Build a small FastAPI endpoint with request/response validation, hard catalog
   filters, and deterministic ranking. Return at most three distinct products.
4. Add AI ranking for soft preferences such as "gym and work calls", restricted
   to the Python-filtered eligible candidates.
5. Compare baseline and AI with approximately 12-20 fixed shopper requests.

Safeguards and behavior:

- Python enforces budget, availability, and other explicit hard constraints.
- Price eligibility uses available inventory units; a product-level result must
  reference an eligible offer/unit rather than an unrelated advertised price.
- Validate model IDs against eligible candidates; reject invalid IDs, deduplicate,
  and cap output at three. Return fewer results when appropriate.
- Read names, specifications, prices, and images from the catalog, not the model.
- Ground explanations in supported catalog facts. Structured output is not proof
  that an explanation is true.
- Use deterministic fallback ranking for invalid output or AI service failure.
- Keep credentials server-side; do not put model calls or API keys in browser code.

Evaluate constraint compliance, valid/unique IDs, preference relevance, factual
support, latency, approximate request cost, and fallback behavior. Include no-match,
conflicting-preference, absent-feature, and constraint-override requests. Report
where AI helps and where it does not; do not assume it always improves results.

## React and Next.js teaching coverage

- Composition, props, children, fragments, conditional rendering, controlled and
  uncontrolled inputs, component APIs, list keys, reconciliation, and identity.
- Render purity for all components, state snapshots, batching, immutable updates,
  derived state, lifting state, and preserving/resetting state.
- Deep coverage of useState, useEffect, and useRef: dependencies, cleanup, stale
  closures, race conditions, DOM focus, and when no Effect is needed.
- State, Context, ref, Effect, and performance hook families; custom hooks;
  useReducer, useContext, useImperativeHandle, useLayoutEffect, useInsertionEffect,
  useEffectEvent, useMemo, useCallback, useTransition, useDeferredValue,
  useOptimistic, useActionState, useId, useSyncExternalStore, useDebugValue,
  useFormStatus, and the use API. Teach specialized APIs at appropriate depth.
- Context versus Redux versus local/URL state and server-data caches. Explain
  NgRx parallels for actions, reducers, selectors, async work, and immutability.
- Strict Mode development checks, Suspense/lazy loading, Error Boundaries,
  accessible UI, meaningful tests, debugging, profiling, and measured optimization.
- Next.js layouts/nested and dynamic routes, Link, query parameters, Server/Client
  boundaries, serialization, hydration, fetching, streaming, loading/error/not-found
  states, caching/revalidation, metadata, images/fonts, and production deployment.
- Review current React features and React Compiler when relevant. Verify support
  before adoption; distinguish React rendering performance from Next.js delivery
  and server caching. Do not add memoization automatically.

## Full commerce roadmap after the January demo

1. Django/DRF/PostgreSQL catalog, migrations, validation, meaningful indexes,
   admin inventory management, registration/login/logout, and authorization.
2. Database-backed product/unit details, catalog discovery and pagination,
   cart availability checks and persistence, accounts, order history/detail pages.
3. Server-priced checkout, shipping/contact validation, preserved order snapshots,
   test payments, confirmation, and clearly scoped shipping/tax behavior.
4. Transactions, concurrent purchase prevention, expiring inventory reservations,
   idempotent checkout, repeated/delayed payment webhooks, and safe recovery.
5. Background jobs, retries/failure handling, logging, security, tests, CI,
   production configuration, deployment, and performance/accessibility review.

Demonstrate that two attempts to buy one used unit cannot both succeed; repeated
checkout creates one logical purchase; repeated/late webhooks preserve correct
state; failures/expiration release reservations; and customers cannot access
another customer's orders.

Portfolio artifacts: live seeded demo, public source/history, architecture and
database diagrams, reproducible setup, test/CI evidence, recommendation evaluation,
documented tradeoffs/limitations, and a short technical walkthrough.

Full scope including recommendations is estimated at 250-380 additional hours from
the December 2 baseline, including January demo work, not added on top of it.
Re-estimate after larger features. It is not promised for January 1.

## Next session

1. Restore the Like New, Good, and Fair controls using the shared condition
   labels. The hook supports those selections, but the current UI exposes only
   All, New, and Used. Remove the unused pricing import and save the catalog
   checkpoint before starting the cart.
2. Begin the Redux Toolkit and React Redux lesson. Add the $44.99 used WD
   Elements drive from its detail page using `unit.id`, navigate to `/cart`,
   and verify that the same physical unit and price appear. Let the learner
   write the first attempt and connect the action, reducer, and selector to NgRx.
3. Aim for the December 15 checkpoint: a shopper submits the React form and
   receives catalog recommendations from the deterministic FastAPI endpoint.
