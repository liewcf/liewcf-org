---
title: Historical Regression Coverage
description: Mapping of historical site fixes to current checks and known coverage limits.
doc_type: reference
status: active
created: 2026-11-29
updated: 2026-11-29
tags:
  - testing
  - regression
audience:
  - maintainer
related:
  - TASKS.md
---

# Historical regression coverage

The audit inspected the subjects of 116 commits reachable through local Git refs and the diffs of the fix, accessibility, and audit commits listed below. Subjects do not identify every possible bug fix, and local refs may omit history. The table distinguishes finite test evidence from proofs and records superseded contracts.

| Historical change | Current contract and evidence | Coverage limit |
| --- | --- | --- |
| `36603e5`, `92a1c3c` | Turnstile tokens must reach verification and only a successful check for this host and action permits email. `tests/contact/worker.test.mjs` exercises invalid token values, all 36 combinations of selected verification results, and service failures with mocked services. | The original Pages Function and inline client implementation were replaced. The checks do not exercise real Cloudflare services. |
| `4fbfe16`, `835ef2b`, `c517299`, `46a97d3` | The contact form identifies required fields, disables Send when verification expires, and announces form outages and submission results. Routine verification updates are silent. Browser tests check the Send button’s accessible description, retry, and confirmation focus. The shared-page checks enforce one main landmark and the homepage test checks portrait alternative text, dimensions and priority. | The former collapsible menu, manual theme switch, Blog and associated test wrapper were retired. Navigation links are visible at mobile widths and the stylesheet follows the system color scheme. Browser assertions exercise accessibility semantics. Actual screen-reader speech and live verification are outside these checks. |
| `4eb7d8a` | `npm run typecheck` checks the current schemas and Astro component props. | The original Blog and portfolio components were removed or replaced. |
| `2127374` | `tests/e2e/navigation.spec.ts` checks current routes and removed Blog routes. | The original paginated catch-all routes were removed. |
| `288cfb2` | The homepage test checks the current profile image assets and markup. | This is an example-based visual asset check, not a test of image suitability. |
| `8f26ced` | The production-output test checks the Astro build script and generated assets. | Cloudflare Pages build configuration and a live deployment are external. |
| `c65c5b1`, `4076118` | The current redirect test checks generated rules and the current contact route. The earlier contact redirect was superseded when a contact page was added. | Astro preview does not apply Cloudflare redirect rules. Live behavior needs a deployed check. |
| `d887244`, `6eb2b8a` | Playwright checks styled list semantics, relative base type sizes, focus, reduced motion, and representative layouts. | Finite viewport and browser checks cannot prove accessibility for all users or devices. |
| `a115157` | Playwright checks the 404, security contact, agent files, and headers generated for Cloudflare. | Hosting applies headers outside Astro preview. |
| `6be9564` | Project live URLs must use HTTP(S) and have empty user information. The browser suite crosses schemes, authorities and path forms, including malformed input. | The URL parser defines normalization. |
| `863f5fc`, `2353fbd` | The fixture build checks all 24 combinations of body presence, Update visibility, target state and publication mode against the actual selector. The browser suite checks 404 visibility at both tested widths. | Validation assumes an Astro-loaded entry and a successful content store lookup. |
| `4076118` | Playwright checks accessible Project link names, current navigation, redirects, and WebMCP registration and outputs. `tests/e2e/published-pages.ts` parses each expected page from local preview and checks it for unique IDs, resolvable ARIA references, and reachable local links and assets. | Browser feature support and live hosting are outside those mocked/local checks. |
| `60ce503` | Dependency versions are locked and the build/typecheck exercises installed packages. | This does not establish that dependencies have no vulnerabilities. |

Updates describing fixes in other repositories are publication content, including ImageZoom and Watch Later Manager. Their implementations and regression tests live in those repositories. They cannot be tested as site implementation fixes from this checkout.

The contact properties use a fixed set of token values and a Cartesian product of verification fields. The browser suite compares the expected published routes with the output directories and sitemap, then checks the links and references in the generated HTML. These are bounded checks, not proofs over all possible inputs or page content. They produce a counterexample when one of the cases fails.

Run the contact checks with `node --test tests/contact/worker.test.mjs`. Run `npm run check` for the site checks after installing the project dependencies.

## Invariants and counterexamples

The following deductions concern the functions in this revision. The checks exercise the production implementation with Astro entries and local browser responses.

**Update publication.** Let B mean the trimmed body is nonempty, E mean its Project exists, U mean the Update is a draft, P mean the Project is a draft, and M mean published-only mode. After schema validation, an entry passes selection exactly when B ∧ E ∧ (U ∨ ¬P). On success it is returned exactly when ¬M ∨ ¬U. To prove the first equivalence, inspect the three rejecting branches in order. An empty body throws, an absent Project throws, and a published Update targeting a draft throws. Every remaining branch returns normally. The final filter implements the second equivalence. Sorting permutes only the surviving entries. Applying this argument to each element proves the claim for any finite collection or identifies the first invalid element. The fixture model enumerates both values of B, U and M and all three target states (missing, published, draft). An old counterexample was a draft with a body pointing to a missing Project. Production used to discard it before the relationship check.

**Featured order.** After processing k featured Projects, the set of used ranks contains precisely their k distinct ranks. The base case is the empty set. At the next iteration an absent or repeated rank throws, otherwise one new rank is inserted. Induction proves uniqueness after a successful traversal. The Project schema separately enforces positive safe integers. A former counterexample to featured-first sorting used the largest allowed integer. An ordinary Project titled A sorted ahead of a featured Project titled Z assigned that rank. The unranked sentinel now exceeds every valid integer. The executable checks cover this boundary, a repeated rank, all six permutations of three distinct ranks, and Update date ties.

**Category filtering.** A category named `all` used to select every card. A single category named `A,B` used to split into two labels. The All button now has its own identity. A category button shows a card exactly when its label matches an entry in the card’s rendered category list. For each click there is exactly one pressed button because the loop compares each button with the clicked element by identity. The browser test exercises both pages with category names that include commas and surrounding spaces.

**Repository URLs.** The old schema accepted `https://github.com//owner/repo` by dropping empty path segments. It also let malformed text throw during `safeParse`. The schema now compares the URL with a canonical GitHub prefix and a path consisting of two nonempty components. The tests vary owner, repository and URL spelling, and check the repository name against the actual route slug.

**Contact acceptance.** For one invocation with a well-formed POST and configured, nonthrowing services, the only branch reaching the mail binding follows strict comparisons of the verifier’s success flag, hostname and action. A success response additionally requires a truthy provider message ID. These are control-flow properties of one invocation. Cross-request deduplication, external delivery and inbox placement lie outside that claim.

The original gate required five invalid files to fail in separate Astro builds. The default gate now exercises their rejection against the real Astro schema and selector in a single disposable build. The valid fixture still goes through the full render, timeline, RSS and sitemap paths. The clean build and browser checks run without the fixture.
